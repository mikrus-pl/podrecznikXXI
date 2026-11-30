---
title: 'Próbny arkusz maturalny z matematyki (poziom rozszerzony) z pełnymi omówieniami'
requirements: ["I.2", "I.4", "II.4", "II.7", "III.2", "III.6", "III.10", "IV.3", "IV.6", "IV.7", "IV.9", "V.2", "VI.1", "VI.2"]
minutes: 90
status: szkic
goals:
  - sprawdzisz w warunkach zbliżonych do egzaminu maturalnego opanowanie pełnego przekroju materiału na poziomie rozszerzonym,
  - 'przećwiczysz precyzyjny zapis wieloetapowych zadań otwartych: dowodu algebraicznego, równania trygonometrycznego, analizy parametru, stycznej do okręgu, optymalizacji z analizą ograniczeń modelu, przekroju bryły oraz reguły Bayesa,'
  - ocenisz samodzielną pracę według jawnego schematu punktowania (30 punktów) i dokładnie wskażesz działy wymagające ostatniego szlifu,
  - utrwalisz strategię gospodarowania czasem i kontrolowania założeń przed oddaniem arkusza.
keywords:
  - próbny arkusz maturalny rozszerzony
  - zadania zamknięte
  - zadania otwarte
  - schemat punktowania
  - dowód nierówności
  - równanie trygonometryczne
  - równanie z parametrem
  - styczna do okręgu
  - optymalizacja z pochodną
  - przekrój graniastosłupa
  - reguła Bayesa
---

## Zanim otworzysz arkusz: zasady rozszerzonej próby generalnej

Przed Tobą kompaktowy próbny arkusz maturalny z matematyki na poziomie rozszerzonym, zaplanowany na **90 minut** samodzielnej pracy w warunkach egzaminacyjnych. Arkusz składa się z **12 zadań** (6 zadań zamkniętych po $1\ \text{pkt}$ oraz 6 wieloetapowych zadań otwartych za łączne $24\ \text{pkt}$), co daje maksymalnie **30 punktów**. Zestaw obejmuje cały przekrój tematyczny szkoły średniej i celowo sprawdza punkty zapalne matury rozszerzonej: warunki zbieżności, nielegalne dzielenie przez funkcje lub wyrażenia ze zmienną, znak pochodnej w dziedzinie modelu oraz precyzyjny język dowodu.

```callout
kind: wskazowka
title: 'Jak przeprowadzić ten próbny egzamin, aby wyciągnąć maksimum korzyści'
text: 'Przygotuj kartki w kratkę, długopis, linijkę, prosty kalkulator oraz **Wybrane wzory matematyczne** (tablice maturalne). Nastaw minutnik na **90 minut** i pracuj bez podglądania rozwiązań. W Części II zapisuj wyraźnie dziedzinę, założenia, wzory i uzasadnienie każdego kroku – dokładnie tak jak w arkuszu CKE. Rozwiązania i schematy punktowania otwórz dopiero po upływie czasu, aby uczciwie policzyć wynik.'
```

| Część arkusza | Zadania | Zakres tematyczny | Maksymalna liczba punktów |
|---|---|---|---|
| Część I – zamknięte | Zadania 1–6 | Logarytmy z zamianą podstawy, nierówność wielomianowa, szereg geometryczny, twierdzenie cosinusów, kombinatoryka, styczna z pochodnej | $6\ \text{pkt}$ (po $1\ \text{pkt}$) |
| Część II – otwarte | Zadanie 7 | Wieloetapowy dowód algebraicznej nierówności z sześcianami | $3\ \text{pkt}$ |
| Część II – otwarte | Zadanie 8 | Równanie trygonometryczne w mierze łukowej | $3\ \text{pkt}$ |
| Część II – otwarte | Zadanie 9 | Równanie kwadratowe z parametrem, wzory Viète'a i nierówność wymierna | $4\ \text{pkt}$ |
| Część II – otwarte | Zadanie 10 | Okrąg, prosta styczna z parametrem i punkt styczności | $4\ \text{pkt}$ |
| Część II – otwarte | Zadanie 11 | Optymalizacja z pochodną i ocena adekwatności modelu | $4\ \text{pkt}$ |
| Część II – otwarte | Zadanie 12 | Finał: przekrój graniastosłupa prostego (A) oraz prawdopodobieństwo całkowite i reguła Bayesa (B) | $6\ \text{pkt}$ ($3 + 3$) |
| **Razem** | **12 zadań** | **Cały przekrój matury rozszerzonej** | **$30\ \text{pkt}$** |

```recap
title: 'Rozgrzewka przed włączeniem minutnika (opcjonalne przypomnienie)'
prompt: 'Zanim uruchomisz stoper na 90 minut, możesz w minutę odświeżyć zasady przekształcania logarytmów i pisania pełnych uzasadnień.'
tabs:
  - label: 'Prawa działań na logarytmach'
    text: 'Logarytmy o różnych podstawach sprowadzamy do wspólnej podstawy wzorem $\log_a b = \frac{\log_c b}{\log_c a}$, a wykładniki wyciągamy przed logarytm wzorem $\log_a(x^r) = r\log_a x$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: 'Odśwież prawa działań na logarytmach'
  - label: 'Pisanie uzasadnień i dowodów'
    text: 'Sprawdzenie tezy dla kilku konkretnych liczb nigdy nie jest dowodem. Dowód musi zaczynać się od ogólnych założeń i prowadzić równoważnymi lub wynikającymi z siebie krokami do niepodważalnego faktu (np. nieujemności kwadratu).'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: 'Odśwież zasady pisania dowodów'
  - label: 'Jak te zasady procentują w tym arkuszu?'
    text: 'W Części I uchronią przed drobnymi błędami rachunkowymi, a w Części II pozwolą zdobyć pełną pulę punktów za metodę i komentarz w zadaniu dowodowym, parametrycznym oraz optymalizacyjnym.'
```

## Część I – Zadania zamknięte (6 pkt, po 1 pkt za każde zadanie)

W każdym z sześciu poniższych zadań dokładnie jedna odpowiedź jest poprawna. Wykonaj krótkie obliczenia na brudnopisie, zanim zaznaczysz odpowiedź.

```quiz
title: 'Część I – zadania zamknięte 1–6 (6 pkt)'
questions:
  - question: 'Zadanie 1 (1 pkt). Dokładna wartość wyrażenia $\log_9 16 \cdot \log_2 3 - \log_5 125$ jest równa:'
    options:
      - text: '$1$'
        feedback: 'Sprawdź znak różnicy: iloczyn dwóch pierwszych logarytmów wynosi $2$, a $\log_5 125 = 3$, więc $2 - 3 = -1$, a nie $+1$.'
      - text: '$-1$'
        correct: true
      - text: '$5$'
        feedback: 'W wyrażeniu odejmujemy $\log_5 125 = 3$ od iloczynu równego $2$ – nie dodajemy tych liczb.'
      - text: '$-2$'
        feedback: 'Przy zamianie podstawy pamiętaj, że $16 = 2^4$ oraz $9 = 3^2$, więc $\log_9 16 = \frac{4}{2\log_2 3}$, co po skróceniu przez $2$ daje $\frac{2}{\log_2 3}$, a po pomnożeniu przez $\log_2 3$ otrzymujemy $2$.'
    explanation: |
      Zamieniamy podstawę pierwszego logarytmu na $2$:

      $$
      \log_9 16 = \frac{\log_2 16}{\log_2 9}
      $$

      Zapisujemy $16 = 2^4$ oraz $9 = 3^2$, a następnie skracamy przez $2$:

      $$
      \log_9 16 = \frac{4}{2\log_2 3}
      $$

      $$
      \log_9 16 = \frac{2}{\log_2 3}
      $$

      Mnożymy przez $\log_2 3$ (czynnik $\log_2 3 \neq 0$ skraca się):

      $$
      \frac{2}{\log_2 3} \cdot \log_2 3 = 2
      $$

      Obliczamy trzeci składnik ($\log_5 125 = 3$, ponieważ $5^3 = 125$) i odejmujemy:

      $$
      2 - 3 = -1
      $$
  - question: 'Zadanie 2 (1 pkt). Zbiorem wszystkich rozwiązań nierówności wielomianowej $x^3 - 4x \ge 0$ jest:'
    options:
      - text: '$[2,\; +\infty)$'
        feedback: 'Pominięto przedział $[-2,\; 0]$ – sprawdź na przykład $x = -1$: $(-1)^3 - 4(-1) = -1 + 4 = 3 \ge 0$.'
      - text: '$[-2,\; 2]$'
        feedback: 'Dla $x = 1$ mamy $1^3 - 4 \cdot 1 = -3 < 0$, więc przedział $(0,\; 2)$ nie spełnia nierówności.'
      - text: '$(-\infty,\; -2] \cup [0,\; 2]$'
        feedback: 'To rozwiązanie nierówności przeciwnej ($x^3 - 4x \le 0$). Dla dużych dodatnich $x$ wyrażenie $x^3 - 4x$ jest dodatnie.'
      - text: '$[-2,\; 0] \cup [2,\; +\infty)$'
        correct: true
    explanation: |
      Wyłączamy wspólny czynnik $x$ przed nawias i rozkładamy różnicę kwadratów:

      $$
      x(x^2 - 4) \ge 0
      $$

      $$
      x(x - 2)(x + 2) \ge 0
      $$

      Pierwiastkami jednokrotnymi są liczby $-2$, $0$ oraz $2$, a współczynnik wiodący przy $x^3$ jest dodatni ($+1$). Wykres wielomianu leży nad osią $OX$ (lub na niej) dla:

      $$
      x \in [-2,\; 0] \cup [2,\; +\infty)
      $$
  - question: 'Zadanie 3 (1 pkt). Dla jakiej wartości $x$ nieskończony szereg geometryczny $4 + 4x + 4x^2 + 4x^3 + \dots$ jest zbieżny i ma sumę równą $10$?'
    options:
      - text: '$0{,}6$'
        correct: true
      - text: '$1{,}4$'
        feedback: 'Dla $x = 1{,}4$ warunek zbieżności $\lvert x \rvert < 1$ nie jest spełniony, więc szereg jest rozbieżny i w ogóle nie ma skończonej sumy.'
      - text: '$-0{,}6$'
        feedback: 'Sprawdź wynik dla $q = -0{,}6$: suma wynosi wtedy $\frac{4}{1 - (-0{,}6)} = \frac{4}{1{,}6} = 2{,}5 \neq 10$.'
      - text: '$0{,}4$'
        feedback: 'Liczba $0{,}4$ to wartość mianownika $1 - x$, a nie samej niewiadomej $x$ (z równości $1 - x = 0{,}4$ wynika $x = 0{,}6$).'
    explanation: |
      Pierwszy wyraz szeregu wynosi $a_1 = 4$, a jego iloraz to $q = x$. Szereg jest zbieżny dla $\lvert x \rvert < 1$. Zapisujemy równanie na sumę szeregu:

      $$
      \frac{4}{1 - x} = 10
      $$

      Mnożymy obie strony przez $(1 - x) \neq 0$:

      $$
      4 = 10 - 10x
      $$

      $$
      10x = 6
      $$

      $$
      x = 0{,}6
      $$

      Ponieważ $\lvert 0{,}6 \rvert < 1$, warunek zbieżności jest spełniony.
  - question: 'Zadanie 4 (1 pkt). W trójkącie $ABC$ boki mają długości $\lvert AB \rvert = 5$ oraz $\lvert BC \rvert = 8$, a miara kąta $\sphericalangle ABC$ wynosi $60^\circ$. Długość boku $AC$ jest równa:'
    options:
      - text: '$\sqrt{129}$'
        feedback: 'We wzorze twierdzenia cosinusów przed iloczynem $2ab\cos\gamma$ stoi znak **minus**, a $\cos 60^\circ = +\frac{1}{2}$, więc odejmujemy $40$, a nie dodajemy.'
      - text: '$9$'
        feedback: 'Kwadrat boku $AC$ wynosi $5^2 + 8^2 - 40 = 49$, więc $\lvert AC \rvert = 7$, a nie $9$.'
      - text: '$7$'
        correct: true
      - text: '$3$'
        feedback: 'W twierdzeniu cosinusów nie odejmujemy $2 \cdot 5 \cdot 8 = 80$ w całości (co dałoby $\lvert AC \rvert^2 = 9$, czyli $\lvert AC \rvert = 3$), tylko mnożymy ten iloczyn przez $\cos 60^\circ = \frac{1}{2}$, uzyskując $-40$.'
    explanation: |
      Stosujemy twierdzenie cosinusów w trójkącie $ABC$ dla boku $AC$ leżącego naprzeciwko kąta $60^\circ$:

      $$
      \lvert AC \rvert^2 = 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cdot \cos 60^\circ
      $$

      Podstawiamy $\cos 60^\circ = \frac{1}{2}$:

      $$
      \lvert AC \rvert^2 = 25 + 64 - 40 = 49
      $$

      Ponieważ długość boku jest dodatnia, otrzymujemy:

      $$
      \lvert AC \rvert = 7
      $$
  - question: 'Zadanie 5 (1 pkt). Ile jest wszystkich czterocyfrowych liczb naturalnych o **różnych** cyfrach, utworzonych wyłącznie z cyfr zbioru $\{1, 2, 3, 4, 5, 6\}$, które są podzielne przez $5$?'
    options:
      - text: '$120$'
        feedback: 'Liczba $5! = 120$ to liczba permutacji pięciu cyfr, natomiast w liczbie czterocyfrowej na pierwsze trzy miejsca wybieramy tylko trzy cyfry z pięciu pozostałych.'
      - text: '$60$'
        correct: true
      - text: '$125$'
        feedback: 'Iloczyn $5 \cdot 5 \cdot 5 = 125$ dopuszcza powtarzanie się cyfr, a treść zadania wymaga różnych cyfr.'
      - text: '$24$'
        feedback: 'Po ustaleniu cyfry $5$ na końcu ze zbioru $6$-elementowego pozostaje jeszcze $5$ różnych cyfr (nie $4$), więc mamy $5 \cdot 4 \cdot 3 = 60$ sposobów.'
    explanation: |
      Aby liczba utworzona ze zbioru $\{1, 2, 3, 4, 5, 6\}$ była podzielna przez $5$, jej cyfra jedności musi być równa $5$ ($1$ możliwość). Pozostałe trzy cyfry (tysięcy, setek i dziesiątek) wybieramy kolejno bez powtórzeń spośród $5$ pozostałych cyfr $\{1, 2, 3, 4, 6\}$. Z reguły mnożenia otrzymujemy:

      $$
      5 \cdot 4 \cdot 3 \cdot 1 = 60
      $$
  - question: 'Zadanie 6 (1 pkt). Współczynnik kierunkowy stycznej do wykresu funkcji $f(x) = x^3 - 3x + 2$ w punkcie o odciętej $x_0 = 2$ jest równy:'
    options:
      - text: '$9$'
        correct: true
      - text: '$4$'
        feedback: 'Liczba $f(2) = 4$ to druga współrzędna punktu styczności na wykresie funkcji, natomiast współczynnik kierunkowy stycznej jest równy wartości pochodnej $f''(2)$.'
      - text: '$12$'
        feedback: 'Zapomniano o pochodnej składnika $-3x$, która wynosi $-3$: od wartości $3 \cdot 2^2 = 12$ odejmujemy $3$, otrzymując $9$.'
      - text: '$3$'
        feedback: 'Pochodna wyrazu $x^3$ wynosi $3x^2$, więc dla $x_0 = 2$ pierwszy składnik to $3 \cdot 4 = 12$, a nie $3 \cdot 2 = 6$.'
    explanation: |
      Współczynnik kierunkowy stycznej w punkcie o odciętej $x_0 = 2$ wynosi $a = f'(2)$. Obliczamy najpierw pochodną funkcji $f(x) = x^3 - 3x + 2$:

      $$
      f'(x) = 3x^2 - 3
      $$

      Podstawiamy argument $x_0 = 2$:

      $$
      f'(2) = 3 \cdot 2^2 - 3
      $$

      $$
      f'(2) = 12 - 3 = 9
      $$
```

## Część II – Zadania otwarte z pełnymi omówieniami (24 pkt)

Rozwiąż poniższe sześć zadań w pełnej formie pisemnej na kartce. Po zakończeniu próby odsłoń rozwiązania, porównaj swój tok rozumowania krok po kroku i przyznaj punkty ściśle według schematu.

```reveal
title: 'Zadanie 7 (3 pkt) – Wieloetapowy dowód nierówności'
prompt: 'Wykaż, że dla dowolnych liczb rzeczywistych $a$ i $b$ spełniających warunek $a + b = 2$ zachodzi nierówność $a^3 + b^3 \ge 2$.'
hint: 'Wyraź jedną zmienną przez drugą ($b = 2 - a$), wstaw ją do lewej strony nierówności $a^3 + b^3$, rozwiń sześcian różnicy $(2 - a)^3$ i zwiń otrzymany trójmian kwadratowy do postaci z nieujemnym kwadratem $(a - 1)^2$.'
steps:
  - label: 'Krok 1 – Wykorzystanie założenia a + b = 2'
    text: 'Z założenia $a + b = 2$ wyznaczamy zmienną $b$ w zależności od zmiennej $a$, aby sprowadzić dowodzoną nierówność do wyrażenia jednej zmiennej rzeczywistej.'
    eq: 'b = 2 - a'
    op: 'Podstawiamy $b = 2 - a$ do lewej strony nierówności $L = a^3 + b^3$'
    why: 'Eliminacja zmiennej $b$ automatycznie wbudowuje założenie $a + b = 2$ w badane wyrażenie.'
  - label: 'Krok 2 – Podstawienie do lewej strony nierówności'
    eq: 'L = a^3 + (2 - a)^3'
    op: 'Rozwijamy $(2 - a)^3$ ze wzoru skróconego mnożenia $(u - v)^3 = u^3 - 3u^2 v + 3uv^2 - v^3$'
    why: 'W rozwinięciu pojawi się wyraz $-a^3$, który natychmiast zredukuje się ze składnikiem $+a^3$ i obniży stopień wielomianu z trzeciego do drugiego.'
  - label: 'Krok 3 – Rozwinięcie sześcianu różnicy i redukcja a^3'
    eq: 'L = a^3 + 8 - 12a + 6a^2 - a^3'
    op: 'Redukujemy $a^3 - a^3 = 0$ i porządkujemy pozostały trójmian kwadratowy'
    why: 'Otrzymujemy wyrażenie $6a^2 - 12a + 8$, w którym widać fragment pełnego kwadratu $6(a^2 - 2a + 1)$.'
  - label: 'Krok 4 – Rozbicie liczby 8 na 6 + 2 i zwinięcie kwadratu'
    eq: 'L = 6a^2 - 12a + 6 + 2'
    op: 'Wyłączamy liczbę $6$ przed pierwsze trzy składniki i stosujemy wzór $a^2 - 2a + 1 = (a - 1)^2$'
    why: 'Postać z kwadratem liczby rzeczywistej pozwala bezpośrednio powołać się na fakt, że kwadrat dowolnej liczby rzeczywistej jest nieujemny.'
  - label: 'Krok 5 – Postać z kwadratem i zakończenie dowodu'
    eq: 'L = 6(a - 1)^2 + 2 \ge 2'
    note: 'Dla każdej liczby rzeczywistej $a$ zachodzi $(a - 1)^2 \ge 0$, więc $6(a - 1)^2 \ge 0$, a po dodaniu liczby $2$ otrzymujemy $6(a - 1)^2 + 2 \ge 2$. Równość zachodzi wyłącznie dla $a = 1$ i $b = 1$.'
result: 'Dla każdych liczb rzeczywistych $a, b$ spełniających $a + b = 2$ zachodzi $a^3 + b^3 = 6(a - 1)^2 + 2 \ge 2$, co kończy dowód.'
answer: |
  **Schemat punktowania (0–3 pkt):**
  - **1 pkt** – wyznaczenie $b = 2 - a$ i poprawne przekształcenie $a^3 + b^3$ do postaci $6a^2 - 12a + 8$ (lub równoważne użycie rozkładu $a^3 + b^3 = (a + b)(a^2 - ab + b^2) = 2(a^2 - ab + b^2)$),
  - **1 pkt** – zapisanie wyrażenia w postaci $6(a - 1)^2 + 2$ (albo doprowadzenie do równoważnej nierówności $6(a - 1)^2 \ge 0$),
  - **1 pkt** – pełne i precyzyjne uzasadnienie prawdziwości nierówności przez powołanie się na nieujemność kwadratu liczby rzeczywistej $(a - 1)^2 \ge 0$ dla każdego $a \in \mathbb{R}$.
```

```reveal
title: 'Zadanie 8 (3 pkt) – Równanie trygonometryczne w mierze łukowej'
prompt: 'Rozwiąż w przedziale $x \in [0,\; 2\pi]$ równanie $\sin(2x) + \cos\left(\frac{\pi}{2} - x\right) = 0$.'
hint: 'Zastosuj wzór redukcyjny dla $\cos\left(\frac{\pi}{2} - x\right)$ oraz wzór na $\sin(2x)$, a następnie wyłącz wspólny czynnik $\sin x$ przed nawias – pod żadnym pozorem nie dziel równania przez $\sin x$!'
steps:
  - label: 'Krok 1 – Użycie wzoru redukcyjnego i wzoru na sinus kąta podwojonego'
    text: 'Ze wzoru redukcyjnego mamy $\cos\left(\frac{\pi}{2} - x\right) = \sin x$, a ze wzoru na kąt podwojony mamy $\sin(2x) = 2\sin x \cos x$.'
    eq: '2\sin x \cos x + \sin x = 0'
    op: 'Wyłączamy wspólny czynnik $\sin x$ przed nawias (nie dzielimy przez $\sin x$!)'
    why: 'Podzielenie równania przez $\sin x$ bez sprawdzenia przypadku $\sin x = 0$ spowodowałoby bezpowrotną utratę rozwiązań $0$, $\pi$ oraz $2\pi$.'
  - label: 'Krok 2 – Postać iloczynowa równania'
    eq: '\sin x \left(2\cos x + 1\right) = 0'
    op: 'Przyrównujemy oba czynniki do zera i rozbijamy problem na dwa równania elementarne'
    why: 'Iloczyn dwóch liczb rzeczywistych jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z tych czynników wynosi zero.'
  - label: 'Krok 3 – Dwa równania elementarne'
    eq: '\sin x = 0 \qquad \text{lub} \qquad \cos x = -\frac{1}{2}'
    op: 'Wyznaczamy wszystkie rozwiązania każdego z dwóch równań w domkniętym przedziale $[0,\; 2\pi]$'
    why: 'Dla $\sin x = 0$ w $[0,\; 2\pi]$ otrzymujemy oba końce przedziału i jego środek ($0, \pi, 2\pi$); cosinus jest ujemny w II i III ćwiartce dla kąta odniesienia $\frac{\pi}{3}$, co daje $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$ oraz $\pi + \frac{\pi}{3} = \frac{4\pi}{3}$.'
  - label: 'Krok 4 – Pełny zbiór rozwiązań w przedziale [0, 2 pi]'
    eq: 'x \in \left\{0,\; \frac{2\pi}{3},\; \pi,\; \frac{4\pi}{3},\; 2\pi\right\}'
result: 'Równanie ma w przedziale $[0,\; 2\pi]$ dokładnie pięć rozwiązań: $0$, $\frac{2\pi}{3}$, $\pi$, $\frac{4\pi}{3}$ oraz $2\pi$.'
answer: |
  **Schemat punktowania (0–3 pkt):**
  - **1 pkt** – zastosowanie wzoru redukcyjnego $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ i wzoru $\sin(2x) = 2\sin x \cos x$ oraz wyłączenie $\sin x$ przed nawias,
  - **1 pkt** – poprawne wyznaczenie obu równań elementarnych $\sin x = 0$ lub $\cos x = -\frac{1}{2}$ i wyznaczenie rozwiązań jednego z nich w $[0,\; 2\pi]$,
  - **1 pkt** – wypisanie wszystkich pięciu rozwiązań w przedziale $[0,\; 2\pi]$: $0$, $\frac{2\pi}{3}$, $\pi$, $\frac{4\pi}{3}$, $2\pi$.
```

```reveal
title: 'Zadanie 9 (4 pkt) – Równanie kwadratowe z parametrem, wzory Viète''a i nierówność wymierna'
prompt: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie kwadratowe $x^2 - (m + 1)x + m + 4 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1, x_2$ spełniające warunek $\frac{1}{x_1} + \frac{1}{x_2} > \frac{1}{2}$.'
hint: 'Zapisz jednocześnie trzy warunki: (1) istnienie dwóch różnych pierwiastków ($\Delta > 0$), (2) niezerowość obu pierwiastków ($x_1 \neq 0$ oraz $x_2 \neq 0$, czyli $x_1 x_2 \neq 0$), (3) warunek na sumę odwrotności zapisany przez wzory Viète''a jako nierówność wymierna $\frac{m + 1}{m + 4} > \frac{1}{2}$ – bez mnożenia jej przez mianownik $m + 4$!'
steps:
  - label: 'Krok 1 – Warunek istnienia dwóch różnych pierwiastków rzeczywistych'
    text: 'Współczynnik przy $x^2$ wynosi $a = 1 \neq 0$, więc równanie jest zawsze kwadratowe. Dwa różne pierwiastki istnieją wtedy i tylko wtedy, gdy $\Delta > 0$:'
    eq: '\Delta = (m + 1)^2 - 4(m + 4) > 0'
    op: 'Rozwijamy nawiasy, redukujemy wyrazy podobne i rozkładamy trójmian na czynniki'
    why: 'Po rozwinięciu otrzymujemy $m^2 + 2m + 1 - 4m - 16$, czyli po redukcji $m^2 - 2m - 15 > 0$, co rozkłada się na $(m - 5)(m + 3) > 0$ i natychmiast daje przedziały znaku wyróżnika.'
  - label: 'Krok 2 – Rozwiązanie warunku delta > 0 oraz warunku niezerowości pierwiastków'
    eq: 'm \in (-\infty,\; -3) \cup (5,\; +\infty) \qquad \text{oraz} \qquad x_1 \neq 0 \;\text{ i }\; x_2 \neq 0 \iff m + 4 \neq 0 \iff m \neq -4'
    op: 'Sprowadzamy lewą stronę nierówności $\frac{1}{x_1} + \frac{1}{x_2} > \frac{1}{2}$ do wspólnego mianownika i podstawiamy wzory Viète''a'
    why: 'Dla $a = 1$, $b = -(m + 1)$, $c = m + 4$ mamy $x_1 + x_2 = m + 1$ oraz $x_1 x_2 = m + 4$, więc $\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2}$.'
  - label: 'Krok 3 – Nierówność wymierna z parametrem m'
    eq: '\frac{m + 1}{m + 4} > \frac{1}{2}'
    op: 'Przenosimy $\frac{1}{2}$ na lewą stronę i sprowadzamy do wspólnego mianownika $2(m + 4)$ (nie mnożymy przez $m + 4$!)'
    why: 'Znak mianownika $m + 4$ zależy od $m$, więc mnożenie przez niego bez rozbicia na przypadki byłoby błędem.'
  - label: 'Krok 4 – Uproszczenie licznika i zamiana ilorazu na iloczyn'
    eq: '\frac{2(m + 1) - (m + 4)}{2(m + 4)} > 0 \iff \frac{m - 2}{2(m + 4)} > 0'
    op: 'Zastępujemy znak ilorazu znakiem iloczynu $(m - 2)(m + 4) > 0$ i odczytujemy przedziały'
    why: 'Miejscami zerowymi są $-4$ i $2$, a współczynnik przy $m^2$ jest dodatni, więc iloczyn jest dodatni dla $m \in (-\infty,\; -4) \cup (2,\; +\infty)$.'
  - label: 'Krok 5 – Część wspólna wszystkich warunków'
    eq: '\Big((-\infty,\; -3) \cup (5,\; +\infty)\Big) \cap \Big((-\infty,\; -4) \cup (2,\; +\infty)\Big)'
    op: 'Wyznaczamy część wspólną przedziałów na osi liczbowej i sprawdzamy warunek $m \neq -4$'
    why: 'Po lewej stronie liczby $-4$ i $-3$ dają część wspólną $(-\infty,\; -4)$ (z otwartym nawiasem przy $-4$, więc warunek $m \neq -4$ jest automatycznie spełniony), a po prawej liczby $2$ i $5$ dają część wspólną $(5,\; +\infty)$.'
  - label: 'Krok 6 – Ostateczny zbiór wartości parametru m'
    eq: 'm \in (-\infty,\; -4) \cup (5,\; +\infty)'
result: 'Wszystkie warunki zadania są spełnione wtedy i tylko wtedy, gdy $m \in (-\infty,\; -4) \cup (5,\; +\infty)$.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – wyznaczenie warunku $\Delta > 0$ i otrzymanie $m \in (-\infty,\; -3) \cup (5,\; +\infty)$ oraz warunku $m \neq -4$,
  - **1 pkt** – zastosowanie wzorów Viète'a i zapisanie nierówności wymiernej $\frac{m + 1}{m + 4} > \frac{1}{2}$,
  - **1 pkt** – poprawne rozwiązanie nierówności wymiernej (bez mnożenia przez $m + 4$) i otrzymanie $m \in (-\infty,\; -4) \cup (2,\; +\infty)$,
  - **1 pkt** – wyznaczenie części wspólnej warunków i podanie odpowiedzi $m \in (-\infty,\; -4) \cup (5,\; +\infty)$.
```

```reveal
title: 'Zadanie 10 (4 pkt) – Okrąg, prosta styczna z parametrem i punkt styczności'
prompt: 'Dany jest okrąg $o$ o równaniu $(x - 3)^2 + (y + 1)^2 = 20$ oraz prosta $l$ o równaniu ogólnym $x - 2y + c = 0$. Wyznacz wszystkie wartości parametru $c \in \mathbb{R}$, dla których prosta $l$ jest styczna do okręgu $o$, a następnie dla **większej** z wyznaczonych wartości $c$ oblicz współrzędne punktu styczności $P$.'
hint: 'Odczytaj środek $S(3,\; -1)$ i promień $r = \sqrt{20} = 2\sqrt{5}$, a następnie rozwiąż równanie $d(S, l) = r$ z wartością bezwzględną. Punkt styczności najwygodniej znaleźć jako punkt przecięcia stycznej $l$ i prostej prostopadłej $k$ przechodzącej przez środek $S$.'
steps:
  - label: 'Krok 1 – Odczytanie parametrów okręgu i zapisanie warunku styczności'
    text: 'Z równania okręgu $(x - 3)^2 + (y + 1)^2 = 20$ odczytujemy środek $S(3,\; -1)$ oraz promień $r = \sqrt{20} = 2\sqrt{5}$. Prosta $l$ jest styczna do okręgu wtedy i tylko wtedy, gdy $d(S, l) = r$.'
    eq: '\frac{\lvert 1 \cdot 3 - 2 \cdot (-1) + c \rvert}{\sqrt{1^2 + (-2)^2}} = 2\sqrt{5}'
    op: 'Upraszczamy wyrażenie w wartości bezwzględnej ($3 + 2 + c = c + 5$) i mnożymy obie strony przez $\sqrt{5}$'
    why: 'Po prawej stronie iloczyn $2\sqrt{5} \cdot \sqrt{5} = 2 \cdot 5 = 10$ usuwa pierwiastek i daje elementarne równanie z wartością bezwzględną.'
  - label: 'Krok 2 – Równanie z wartością bezwzględną na parametr c'
    eq: '\lvert c + 5 \rvert = 10'
    op: 'Rozbijamy równanie na dwa przypadki: $c + 5 = 10$ lub $c + 5 = -10$'
    why: 'Istnieją dokładnie dwie proste o równoległym kierunku $x - 2y + c = 0$ styczne do okręgu – po jego przeciwnych stronach.'
  - label: 'Krok 3 – Obie wartości parametru c i wybór większej z nich'
    eq: 'c_1 = 5 \qquad \text{lub} \qquad c_2 = -15'
    note: 'Większą wartością jest $c = 5$, co daje równanie stycznej $l_1\colon x - 2y + 5 = 0$.'
    op: 'Wyznaczamy równanie prostej $k$ prostopadłej do $l_1$ i przechodzącej przez środek $S(3,\; -1)$'
    why: 'Promień poprowadzony do punktu styczności jest zawsze prostopadły do stycznej; dla $x - 2y + 5 = 0$ rodzina prostych prostopadłych ma postać $2x + y + D = 0$.'
  - label: 'Krok 4 – Warunek przejścia prostej prostopadłej k przez S(3, -1)'
    eq: '2 \cdot 3 + (-1) + D = 0'
    op: 'Obliczamy $6 - 1 = 5$ i przenosimy $5$ na prawą stronę równania'
    why: 'Wyznaczamy wyraz wolny $D = -5$, co jednoznacznie określa równanie prostej prostopadłej $k\colon 2x + y - 5 = 0$.'
  - label: 'Krok 5 – Układ równań prostych l_1 oraz k'
    eq: '\begin{cases} x - 2y = -5 \\ 2x + y = 5 \end{cases}'
    op: 'Mnożymy drugie równanie przez $2$ ($4x + 2y = 10$) i dodajemy równania stronami'
    why: 'Składniki $-2y$ oraz $+2y$ znoszą się, dając $5x = 5$, czyli $x = 1$, a po podstawieniu do drugiego równania otrzymujemy $2 \cdot 1 + y = 5$, więc $y = 3$.'
  - label: 'Krok 6 – Współrzędne punktu styczności P'
    eq: 'P(1,\; 3)'
    note: 'Szybka kontrola na okręgu: $(1 - 3)^2 + (3 + 1)^2 = 4 + 16 = 20$ – punkt $P$ leży zarówno na stycznej $l_1$, jak i na okręgu $o$.'
result: 'Prosta $l$ jest styczna do okręgu $o$ dla $c = 5$ lub $c = -15$. Dla $c = 5$ punktem styczności jest $P(1,\; 3)$.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – odczytanie $S(3,\; -1)$ oraz $r = 2\sqrt{5}$ i zapisanie warunku styczności $d(S, l) = r$,
  - **1 pkt** – wyznaczenie obu wartości parametru $c = 5$ oraz $c = -15$,
  - **1 pkt** – zapisanie poprawnej metody wyznaczenia punktu styczności dla $c = 5$ (prosta prostopadła $2x + y - 5 = 0$ lub podstawienie $x = 2y - 5$ do równania okręgu),
  - **1 pkt** – obliczenie współrzędnych punktu styczności $P(1,\; 3)$.
```

```reveal
title: 'Zadanie 11 (4 pkt) – Optymalizacja z pochodną i ocena adekwatności modelu'
prompt: 'Zakład produkuje otwarte od góry prostopadłościenne zbiorniki z blachy o kwadratowej podstawie o boku $x$ i wysokości $h$. Objętość każdego zbiornika musi wynosić dokładnie $V = 32\ \text{m}^3$. Koszt wykonania $1\ \text{m}^2$ dna jest równy kosztowi wykonania $1\ \text{m}^2$ ścian bocznych, więc dążymy do zminimalizowania całkowitego pola powierzchni zużytej blachy $P(x)$. Zapisz wzór funkcji $P(x)$ wraz z dziedziną, wyznacz wymiary zbiornika minimalizujące pole powierzchni oraz podaj to minimalne pole. Na koniec wskaż jedno praktyczne ograniczenie tego modelu matematycznego.'
hint: 'Ze stałej objętości $x^2 h = 32$ wyznacz $h = \frac{32}{x^2}$ i wstaw do wzoru na pole powierzchni otwartego zbiornika $P = x^2 + 4xh$. Pamiętaj o rozkładzie licznika pochodnej $P''(x)$ i wykazaniu minimum globalnego w całej dziedzinie $(0,\; +\infty)$!'
steps:
  - label: 'Krok 1 – Zależność wymiarów, funkcja celu P(x) i dziedzina'
    text: 'Z warunku objętości $x^2 h = 32$ wyznaczamy wysokość $h = \frac{32}{x^2}$. Wymiar podstawy musi spełniać $x > 0$ (wówczas automatycznie $h > 0$), więc dziedziną modelu jest $D = (0,\; +\infty)$. Zbiornik jest otwarty od góry, więc składa się z jednego dna $x^2$ i czterech ścian bocznych $4xh$:'
    eq: 'P(x) = x^2 + 4x \cdot \frac{32}{x^2} = x^2 + \frac{128}{x}, \qquad x \in (0,\; +\infty)'
    op: 'Zapisujemy $\frac{128}{x} = 128 x^{-1}$ i obliczamy pochodną $P''(x)$ ze wzoru na pochodną funkcji potęgowej'
    why: 'Zapis potęgowy pozwala obliczyć pochodną bezpośrednio: $(x^{-1})'' = -x^{-2} = -\frac{1}{x^2}$.'
  - label: 'Krok 2 – Pochodna funkcji pola powierzchni P''(x)'
    eq: 'P''(x) = 2x - \frac{128}{x^2}'
    op: 'Sprowadzamy pochodną do wspólnego mianownika $x^2$ i rozkładamy licznik ze wzoru $a^3 - b^3$'
    why: 'Mamy $2x^3 - 128 = 2(x^3 - 64) = 2(x - 4)(x^2 + 4x + 16)$, co pozwala od razu ocenić znak pochodnej w całej dziedzinie.'
  - label: 'Krok 3 – Postać iloczynowa pochodnej P''(x)'
    eq: 'P''(x) = \frac{2(x - 4)(x^2 + 4x + 16)}{x^2}'
    op: 'Wyznaczamy znak czynników w dziedzinie $x \in (0,\; +\infty)$'
    why: 'Dla każdego $x > 0$ zarówno czynnik $x^2$, jak i każdy ze składników sumy $x^2 + 4x + 16$ są ściśle dodatnie, więc znak pochodnej $P''(x)$ pokrywa się dokładnie ze znakiem czynnika $(x - 4)$.'
  - label: 'Krok 4 – Monotoniczność i dowód minimum globalnego'
    eq: '\begin{aligned} P''(x) < 0 &\iff x \in (0,\; 4) \\ P''(x) = 0 &\iff x = 4 \\ P''(x) > 0 &\iff x \in (4,\; +\infty) \end{aligned}'
    note: 'Funkcja $P$ jest ściśle malejąca w przedziale $(0,\; 4]$ i ściśle rosnąca w przedziale $[4,\; +\infty)$, więc w punkcie $x = 4\ \text{m}$ osiąga najmniejszą wartość w całej dziedzinie $(0,\; +\infty)$.'
    op: 'Obliczamy optymalną wysokość $h$ oraz minimalne pole powierzchni $P(4)$'
    why: 'Podstawiamy $x = 4$ do wzoru $h = \frac{32}{x^2}$ oraz do wzoru $P(x) = x^2 + \frac{128}{x}$.'
  - label: 'Krok 5 – Optymalne wymiary zbiornika i minimalne zużycie blachy'
    eq: 'h = \frac{32}{4^2} = 2\ \text{m}, \qquad P_{\min} = 4^2 + \frac{128}{4} = 48\ \text{m}^2'
result: 'Minimalne pole zużytej blachy wynosi $48\ \text{m}^2$ dla zbiornika o kwadratowej podstawie o boku $4\ \text{m}$ i wysokości $2\ \text{m}$. Praktyczne ograniczenie modelu: wzór pomija grubość ścianek, zakładki spawalnicze oraz odpady przy cięciu arkuszy blachy (a w praktyce grubsze dno zwiększa jednostkowy koszt dna względem ścian bocznych).'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – wyznaczenie $h = \frac{32}{x^2}$, zapisanie funkcji $P(x) = x^2 + \frac{128}{x}$ i podanie dziedziny $x \in (0,\; +\infty)$,
  - **1 pkt** – poprawne obliczenie pochodnej $P'(x) = 2x - \frac{128}{x^2}$ i wyznaczenie miejsca zerowego $x = 4$,
  - **1 pkt** – pełne uzasadnienie minimum globalnego w $(0,\; +\infty)$ na podstawie znaku pochodnej $P'(x)$ (spadek na $(0, 4]$, wzrost na $[4, +\infty)$),
  - **1 pkt** – wyznaczenie optymalnych wymiarów ($4\ \text{m} \times 4\ \text{m} \times 2\ \text{m}$), minimalnego pola $48\ \text{m}^2$ oraz wskazanie sensownego ograniczenia praktycznego modelu.
```

```reveal
title: 'Zadanie 12 (6 pkt) – Finał arkusza: przekrój graniastosłupa prostego (A) oraz reguła Bayesa (B)'
prompt: '**Część A (3 pkt):** W graniastosłupie prawidłowym trójkątnym $ABCA''B''C''$ krawędź podstawy ma długość $a = 4\sqrt{3}\ \text{cm}$. Przez krawędź $AB$ dolnej podstawy i wierzchołek $C''$ górnej podstawy poprowadzono płaszczyznę przekroju nachyloną do płaszczyzny podstawy pod kątem $30^\circ$. Oblicz pole przekroju $\triangle ABC''$. **Część B (3 pkt):** Rzadki błąd fabryczny występuje w $4\%$ produkowanych czujników. Automatyczny test wykrywa ten błąd (daje wynik pozytywny) z prawdopodobieństwem $0{,}90$ dla czujnika wadliwego, ale daje też wynik fałszywie pozytywny z prawdopodobieństwem $0{,}05$ dla czujnika sprawnego. Losowo wybrany czujnik otrzymał wynik pozytywny. Oblicz prawdopodobieństwo otrzymania wyniku pozytywnego dla losowego czujnika oraz prawdopodobieństwo, że czujnik z wynikiem pozytywnym jest rzeczywiście wadliwy (wynik zapisz jako ułamek nieskracalny i w przybliżeniu do $0{,}1$ punktu procentowego).'
hint: 'W części A oznacz środek krawędzi $AB$ jako $M$: kąt nachylenia przekroju do podstawy to $\sphericalangle C''MC = 30^\circ$ w trójkącie prostokątnym $\triangle C''MC$. W części B zdefiniuj $W$ (wadliwy), $W''$ (sprawny) i $T^+$ (test pozytywny), oblicz najpierw $P(T^+)$ ze wzoru na prawdopodobieństwo całkowite, a potem $P(W \mid T^+)$ z reguły Bayesa.'
steps:
  - label: 'Część A – Krok 1: Wysokość podstawy CM w trójkącie równobocznym ABC'
    text: 'Niech $M$ będzie środkiem krawędzi $AB$. W trójkącie równobocznym $\triangle ABC$ wysokość $CM$ jest prostopadła do $AB$, a z twierdzenia o trzech prostych prostopadłych również wysokość przekroju $C''M$ jest prostopadła do $AB$. Kąt nachylenia przekroju do podstawy to zatem $\sphericalangle C''MC = 30^\circ$. Obliczamy $\lvert CM \rvert = \frac{a\sqrt{3}}{2}$:'
    eq: '\lvert CM \rvert = \frac{4\sqrt{3} \cdot \sqrt{3}}{2} = 6\ \text{cm}'
    op: 'Wyznaczamy wysokość przekroju $\lvert C''M \rvert$ z cosinusa kąta $30^\circ$ w trójkącie prostokątnym $\triangle C''MC$'
    why: 'Odcinek $CM$ leży przy kącie $30^\circ$, a odcinek $C''M$ jest przeciwprostokątną w trójkącie $\triangle C''MC$, więc $\cos 30^\circ = \frac{\lvert CM \rvert}{\lvert C''M \rvert}$.'
  - label: 'Część A – Krok 2: Związek trygonometryczny dla wysokości przekroju C''M'
    eq: '\frac{\sqrt{3}}{2} = \frac{6}{\lvert C''M \rvert}'
    op: 'Mnożymy na krzyż, dzielimy przez $\sqrt{3}$ i usuwamy niewymierność z mianownika'
    why: 'Z równości $\sqrt{3}\,\lvert C''M \rvert = 12$ otrzymujemy ułamek $\frac{12}{\sqrt{3}}$, a po rozszerzeniu licznika i mianownika przez $\sqrt{3}$ dostajemy $\frac{12\sqrt{3}}{3}$, czyli $4\sqrt{3}\ \text{cm}$.'
  - label: 'Część A – Krok 3: Wysokość przekroju i pole trójkąta ABC'''
    eq: '\lvert C''M \rvert = 4\sqrt{3}\ \text{cm}'
    op: 'Obliczamy pole przekroju $\triangle ABC''$ ze wzoru $P = \frac{1}{2} \lvert AB \rvert \cdot \lvert C''M \rvert$'
    why: 'Podstawiamy długość podstawy $\lvert AB \rvert = 4\sqrt{3}\ \text{cm}$ oraz wysokość $\lvert C''M \rvert = 4\sqrt{3}\ \text{cm}$; iloczyn $\sqrt{3} \cdot \sqrt{3} = 3$ daje dokładną liczbę całkowitą.'
  - label: 'Część A – Krok 4: Pole przekroju trójkątnego'
    eq: 'P_{\triangle ABC''} = \frac{1}{2} \cdot 4\sqrt{3} \cdot 4\sqrt{3} = 24\ \text{cm}^2'
    op: 'Przechodzimy do części B: wypisujemy dane prawdopodobieństwa i stosujemy twierdzenie o prawdopodobieństwie całkowitym'
    why: 'Zdarzenia $W$ (czujnik wadliwy, $P(W) = 0{,}04$) oraz $W''$ (czujnik sprawny, $P(W'') = 0{,}96$) tworzą rozłączny podział całej populacji czujników.'
  - label: 'Część B – Krok 1: Prawdopodobieństwo całkowite wyniku pozytywnego P(T^+)'
    text: 'Oznaczmy przez $W$ zdarzenie „wylosowany czujnik jest wadliwy” ($P(W) = 0{,}04$), przez $W''$ zdarzenie przeciwne „czujnik jest sprawny” ($P(W'') = 0{,}96$), a przez $T^+$ zdarzenie „test dał wynik pozytywny” ($P(T^+ \mid W) = 0{,}90$ oraz $P(T^+ \mid W'') = 0{,}05$). Z twierdzenia o prawdopodobieństwie całkowitym:'
    eq: 'P(T^+) = 0{,}04 \cdot 0{,}90 + 0{,}96 \cdot 0{,}05'
    op: 'Obliczamy oba iloczyny ($0{,}036$ oraz $0{,}048$) i dodajemy otrzymane składniki'
    why: 'Suma udziałów prawdziwie pozytywnych i fałszywie pozytywnych daje łączną szansę pojawienia się alarmu testu.'
  - label: 'Część B – Krok 2: Wartość prawdopodobieństwa P(T^+)'
    eq: 'P(T^+) = 0{,}036 + 0{,}048 = 0{,}084'
    op: 'Stosujemy regułę Bayesa do obliczenia prawdopodobieństwa warunkowego $P(W \mid T^+)$'
    why: 'Dzielimy prawdopodobieństwo gałęzi „czujnik wadliwy i test pozytywny” ($0{,}036$) przez całe prawdopodobieństwo pozytywnego wyniku ($0{,}084$).'
  - label: 'Część B – Krok 3: Podstawienie do reguły Bayesa'
    eq: 'P(W \mid T^+) = \frac{0{,}036}{0{,}084}'
    op: 'Mnożymy licznik i mianownik przez $1000$, skracamy ułamek $\frac{36}{84}$ przez $12$ i zaokrąglamy procentowo'
    why: 'Największy wspólny dzielnik liczb $36$ i $84$ wynosi $12$, więc otrzymujemy ułamek nieskracalny $\frac{3}{7}$, co w zapisie procentowym daje około $42{,}9\%$.'
  - label: 'Część B – Krok 4: Prawdopodobieństwo rzeczywistej wady przy pozytywnym teście'
    eq: 'P(W \mid T^+) = \frac{3}{7} \approx 42{,}9\%'
    note: 'Zauważ ważny wniosek praktyczny: ponieważ wada jest rzadka ($4\%$), ponad połowa alarmów testu ($\frac{4}{7} \approx 57{,}1\%$) to fałszywe alarmy, dlatego pojedynczy wynik pozytywny wymaga zwykle drugiego testu weryfikującego.'
result: 'Część A: pole przekroju $\triangle ABC''$ wynosi $24\ \text{cm}^2$. Część B: prawdopodobieństwo wyniku pozytywnego wynosi $P(T^+) = 0{,}084$, a prawdopodobieństwo rzeczywistej wady przy wyniku pozytywnym jest równe $\frac{3}{7} \approx 42{,}9\%$.'
answer: |
  **Schemat punktowania (0–6 pkt):**
  - **Część A – 1 pkt:** obliczenie wysokości podstawy $\lvert CM \rvert = 6\ \text{cm}$ i poprawne wskazanie kąta nachylenia $\sphericalangle C'MC = 30^\circ$,
  - **Część A – 1 pkt:** wyznaczenie wysokości przekroju $\lvert C'M \rvert = 4\sqrt{3}\ \text{cm}$,
  - **Część A – 1 pkt:** obliczenie pola przekroju $P = 24\ \text{cm}^2$,
  - **Część B – 1 pkt:** poprawne zapisanie prawdopodobieństwa całkowitego i obliczenie $P(T^+) = 0{,}084$,
  - **Część B – 1 pkt:** poprawne zapisanie wzoru Bayesa dla $P(W \mid T^+)$,
  - **Część B – 1 pkt:** obliczenie ułamka nieskracalnego $\frac{3}{7}$ oraz przybliżenia $42{,}9\%$.
```

## Jak zdiagnozować swój wynik i zaplanować ostatnie powtórki?

Zsumuj wszystkie zdobyte punkty (maksymalnie $30\ \text{pkt}$) i przelicz je na procenty, aby rzetelnie ocenić bieżący poziom przygotowania do matury rozszerzonej:

| Wynik punktowy | Procent | Co oznacza ten wynik? | Co zrobić przed egzaminem? |
|---|---|---|---|
| $26\text{–}30\ \text{pkt}$ | $87\%\text{–}100\%$ | Znakomite opanowanie materiału rozszerzonego i dojrzałość argumentacji | Szlifuj wyłącznie czystość zapisu dowodów i szybkość sprawdzania założeń brzegowych |
| $20\text{–}25\ \text{pkt}$ | $67\%\text{–}83\%$ | Bardzo wysoki, konkurencyjny wynik na kierunki ścisłe i techniczne | Wypisz konkretne 1–2 zadania, w których zabrakło pełnej punktacji, i rozwiąż po trzy warianty tego samego typu |
| $14\text{–}19\ \text{pkt}$ | $47\%\text{–}63\%$ | Solidny fundament z dużym potencjałem szybkiego skoku wyniku | Skup się na schematach za $4\ \text{pkt}$: parametr z Viète'em, styczna do okręgu i optymalizacja z pochodną |
| $8\text{–}13\ \text{pkt}$ | $27\%\text{–}43\%$ | Część metod działa, ale tracisz punkty na założeniach lub w połowie obliczeń | Wróć uważnie do obu części powtórki maturalnej i ćwicz zadania etapami – najpierw dziedzina, potem metoda, na końcu rachunek |
| $0\text{–}7\ \text{pkt}$ | $0\%\text{–}23\%$ | Potrzeba systematycznego uporządkowania bloków od podstaw | Zamiast rzucać się na pełne arkusze, przerób osobno bloki: logarytmy i wielomiany, trygonometrię, analityczną i pochodną |

Przeanalizuj każdy utracony punkt według mapy powtórek:
- **Błędy w zadaniach 1, 2, 3, 6, 9, 11** – wróć do *Powtórki przed maturą rozszerzoną cz. 1* (zamiana podstawy logarytmu, nierówności wielomianowe i wymierne, zbieżność szeregu, parametr z wzorami Viète'a, styczna i optymalizacja z pochodną).
- **Błędy w zadaniach 4, 5, 8, 10, 12** – wróć do *Powtórki przed maturą rozszerzoną cz. 2* (twierdzenie cosinusów, kombinatoryka, równania trygonometryczne, odległość punktu od prostej i okrąg, przekroje brył oraz reguła Bayesa).
- **Błędy w zadaniu 7** – wróć do lekcji *Wieloetapowe dowody matematyczne* (wykorzystanie założeń, zwijanie do kwadratu, kompletność uzasadnienia).

```steps
title: 'Strategia na maturę rozszerzoną – cztery żelazne nawyki'
steps:
  - icon: 1
    title: 'Czytaj zadanie z ołówkiem i wypisuj założenia w pierwszej linijce'
    text: 'Zanim wykonasz jakiekolwiek przekształcenie, zapisz dziedzinę, warunek $a(m) \neq 0$, warunek $\Delta > 0$ albo $\lvert q \rvert < 1$. Ta jedna linijka daje pewne punkty w schemacie i chroni przed fałszywą odpowiedzią.'
  - icon: 2
    title: 'Rozwiązuj arkusz w dwóch przemyślanych przejściach'
    text: 'W pierwszym przejściu zbierz pewne punkty ze wszystkich zadań, w których od razu widzisz ścieżkę. Jeśli zadanie blokuje pracę na ponad 5 minut, zostaw wolne miejsce i przejdź dalej – w drugim podejściu ze spokojną głową znacznie łatwiej zauważyć właściwy rozkład albo trójkąt pomocniczy.'
  - icon: 3
    title: 'Pisz czysto dla egzaminatora, nie skrótami dla siebie'
    text: 'W zadaniach otwartych na poziomie rozszerzonym egzaminator ocenia poprawność logiki: nie dziel przez $\sin x$ ani przez $(m + 4)$, pokazuj zmianę znaku pochodnej $P''(x)$, a w dowodzie zapisuj wyraźnie, z jakiego faktu korzystasz na końcu.'
  - icon: 4
    title: 'Ostatnie 15 minut przeznacz na kontrolę brzegów i odpowiedzi'
    text: 'Sprawdź na konkretnej liczbie z otrzymanego przedziału, czy nierówność z parametrem naprawdę zachodzi, podstaw punkt styczności do obu równań i upewnij się, że odpowiadasz dokładnie na zadane pytanie (np. wymiary oraz pole, a nie sam bok $x$).'
done: 'Masz w ręku sprawdzoną strategię – teraz każdy kolejny arkusz będzie tylko szybszy i spokojniejszy!'
```

## Podsumowanie

- **Kompaktowy próbny arkusz pokazuje realny stan gotowości:** łączy zadania szybkie z zadaniami wieloetapowymi, w których liczy się zarówno poprawny pomysł, jak i kompletność założeń.
- **Punkty na maturze rozszerzonej zdobywa się za strukturę rozumowania:** dziedzina, warunek zbieżności szeregu, rozkład na czynniki bez gubienia rozwiązań oraz badanie znaku pochodnej są równie ważne jak końcowa liczba.
- **W zadaniach geometrycznych i probabilistycznych kluczowa jest pierwsza wizualizacja:** wyjęty trójkąt prostokątny z przekroju graniastosłupa i przejrzyste drzewko z hipotezami do reguły Bayesa eliminują większość pomyłek.
- **Model matematyczny warto oceniać krytycznie:** wynik z optymalizacji czy z reguły Bayesa ma sens dopiero po skonfrontowaniu go z założeniami praktycznymi (np. kosztem materiału czy rzadkością wady).
- **Każdy błąd w próbnym arkuszu jest darmową lekcją przed majem:** potraktuj tabelę diagnozy jako listę konkretnych tematów do powtórzenia, a nie jako wyrok.
