---
title: 'Próbny arkusz maturalny z matematyki (poziom rozszerzony) z pełnymi omówieniami'
requirements: ["II.5", "III.1", "III.2", "III.3", "III.5", "VI.2", "VII.6", "IX.1", "IX.4", "X.2", "XI.1", "XII.1", "XIII.3", "XIII.6"]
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

Przed Tobą kompaktowy próbny arkusz maturalny z matematyki na poziomie rozszerzonym, zaplanowany na **90 minut** pracy w warunkach egzaminacyjnych. Takie bezpieczne podejście przed majem pozwala spokojnie przetestować tempo, sprawdzić odporność na stres i wykryć drobne luki, zanim zaważą na wyniku.

Arkusz zawiera **12 zadań** – 6 zamkniętych po $1\ \text{pkt}$ oraz 6 wieloetapowych zadań otwartych za $24\ \text{pkt}$ – czyli łącznie **30 punktów**. Zestaw przekrojowo weryfikuje najczęstsze pułapki matury rozszerzonej: warunki zbieżności, dzielenie przez wyrażenia ze zmienną, znak pochodnej w dziedzinie oraz pełny zapis dowodu. Zdobędziesz tu rzetelną diagnozę i gotowy plan ostatnich powtórek.

```callout
kind: wskazowka
title: 'Jak przeprowadzić ten próbny egzamin, aby wyciągnąć maksimum korzyści'
text: 'Przygotuj kartki w kratkę, długopis, linijkę, prosty kalkulator oraz **Wybrane wzory matematyczne** (tablice maturalne). Nastaw minutnik na **90 minut** i pracuj bez podglądania rozwiązań. W Części II zapisuj wyraźnie dziedzinę, założenia, wzory i uzasadnienie każdego kroku – dokładnie tak jak w arkuszu CKE. Rozwiązania i schematy punktowania otwórz dopiero po upływie czasu, aby uczciwie policzyć wynik.'
```

| Część arkusza | Zadania | Zakres tematyczny | Maksymalna liczba punktów |
|---|---|---|---|
| Część I – zamknięte | Zadania 1–6 | Logarytmy z zamianą podstawy, nierówność wielomianowa, szereg geometryczny, twierdzenie cosinusów, kombinatoryka, styczna z pochodnej | $6\ \text{pkt}$ (po $1\ \text{pkt}$) |
| Część II – otwarte | Zadanie 7 | Wieloetapowy dowód algebraicznej nierówności z sześcianami | $3\ \text{pkt}$ |
| Część II – otwarte | Zadanie 8 | Równanie trygonometryczne w mierze łukowej (w radianach) | $3\ \text{pkt}$ |
| Część II – otwarte | Zadanie 9 | Równanie kwadratowe z parametrem, wzory Viète'a (suma i iloczyn pierwiastków) i nierówność wymierna | $4\ \text{pkt}$ |
| Część II – otwarte | Zadanie 10 | Okrąg, prosta styczna z parametrem i punkt styczności | $4\ \text{pkt}$ |
| Część II – otwarte | Zadanie 11 | Optymalizacja z pochodną i ocena adekwatności modelu (ograniczenia praktyczne wzoru) | $4\ \text{pkt}$ |
| Część II – otwarte | Zadanie 12 | Finał: przekrój graniastosłupa prostego (A) oraz prawdopodobieństwo całkowite i reguła Bayesa (B) | $6\ \text{pkt}$ ($3 + 3$) |
| **Razem** | **12 zadań** | **Cały przekrój matury rozszerzonej** | **$30\ \text{pkt}$** |

```recap
title: 'Rozgrzewka przed włączeniem minutnika (opcjonalne przypomnienie)'
prompt: 'Zanim uruchomisz stoper na 90 minut, możesz w minutę odświeżyć zasady przekształcania logarytmów i pisania pełnych uzasadnień.'
tabs:
  - label: 'Prawa działań na logarytmach'
    text: 'Logarytmy o różnych podstawach sprowadzamy do wspólnej podstawy wzorem $\log_a b = \frac{\log_c b}{\log_c a}$, a wykładniki wyciągamy przed logarytm wzorem $\log_a(x^r) = r\log_a x$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: 'Odśwież prawa działań na logarytmach'
  - label: 'Pisanie uzasadnień i dowodów'
    text: 'Sprawdzenie tezy dla kilku konkretnych liczb nigdy nie jest dowodem. Dowód musi zaczynać się od ogólnych założeń i prowadzić równoważnymi lub wynikającymi z siebie krokami do niepodważalnego faktu (np. nieujemności kwadratu).'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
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
idea: 'Plan: założenie $a + b = 2$ pozwala wyrazić $b$ przez $a$ – wtedy lewa strona staje się wyrażeniem jednej zmiennej. Po rozwinięciu sześcianu $a^3$ się skróci i zostanie trójmian kwadratowy, który zwijamy do postaci „liczba razy kwadrat plus stała”. Kwadrat nigdy nie jest ujemny – na tym opiera się cały dowód.'
steps:
  - label: 'Założenie'
    text: 'Z założenia $a + b = 2$ wyznaczamy $b$:'
    eq: 'b = 2 - a'
    op: 'Podstawiamy do lewej strony $L = a^3 + b^3$'
    why: 'Eliminując $b$, wbudowujemy założenie $a + b = 2$ w badane wyrażenie – dalej nie trzeba już o nim pamiętać.'
  - eq: 'L = a^3 + (2 - a)^3'
    op: 'Rozwijamy $(2 - a)^3$ ze wzoru $(u - v)^3 = u^3 - 3u^2 v + 3uv^2 - v^3$'
    why: 'Tu $u = 2$, $v = a$: $8 - 3 \cdot 4 \cdot a + 3 \cdot 2 \cdot a^2 - a^3 = 8 - 12a + 6a^2 - a^3$. Wyraz $-a^3$ zredukuje się z $+a^3$ i obniży stopień z trzeciego do drugiego.'
  - eq: 'L = a^3 + 8 - 12a + 6a^2 - a^3'
    op: 'Redukujemy $a^3 - a^3 = 0$ i porządkujemy według potęg $a$'
  - label: 'Zwinięcie kwadratu'
    eq: 'L = 6a^2 - 12a + 8'
    op: 'Rozbijamy $8 = 6 + 2$'
    why: 'Chcemy wyłączyć $6$ z trzech składników tak, żeby w nawiasie powstał pełny kwadrat $a^2 - 2a + 1$ – do tego potrzeba $6 \cdot 1 = 6$, a reszta $2$ zostaje osobno.'
  - eq: 'L = 6a^2 - 12a + 6 + 2'
    op: 'Wyłączamy $6$ z trzech pierwszych składników'
  - eq: 'L = 6(a^2 - 2a + 1) + 2'
    op: 'Zwijamy nawias ze wzoru $a^2 - 2a + 1 = (a - 1)^2$'
    why: 'To wzór na kwadrat różnicy czytany od końca.'
  - label: 'Wniosek'
    eq: 'L = 6(a - 1)^2 + 2'
    op: 'Szacujemy z dołu'
    why: 'Dla każdego $a \in \mathbb{R}$ mamy $(a - 1)^2 \ge 0$, więc $6(a - 1)^2 \ge 0$ (mnożenie przez dodatnie $6$ nie zmienia znaku), a po dodaniu $2$ dostajemy $L \ge 2$. Równość zachodzi wyłącznie dla $a = 1$ i $b = 1$.'
final: 'a^3 + b^3 = 6(a - 1)^2 + 2 \ge 2'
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
idea: 'Sprowadzamy równanie do iloczynu równego zeru: wzór redukcyjny zamienia $\cos\left(\frac{\pi}{2} - x\right)$ na $\sin x$, a wzór na sinus kąta podwojonego rozkłada $\sin(2x)$. Wspólny czynnik $\sin x$ **wyłączamy**, a nie dzielimy przez niego – dzielenie zgubiłoby rozwiązania, w których $\sin x = 0$. Potem każdy czynnik rozwiązujemy osobno.'
parts:
  - label: 'Postać iloczynowa'
    task: '\sin(2x) + \cos\left(\frac{\pi}{2} - x\right) = 0'
    steps:
      - text: 'Ze wzoru redukcyjnego $\cos\left(\frac{\pi}{2} - x\right) = \sin x$, a ze wzoru na kąt podwojony $\sin(2x) = 2\sin x \cos x$:'
        eq: '2\sin x \cos x + \sin x = 0'
        op: 'Wyłączamy wspólny czynnik $\sin x$ przed nawias (nie dzielimy przez $\sin x$!)'
        why: 'Rozdzielność mnożenia czytana od końca. Podzielenie równania przez $\sin x$ bez sprawdzenia przypadku $\sin x = 0$ spowodowałoby bezpowrotną utratę rozwiązań $0$, $\pi$ oraz $2\pi$.'
      - eq: '\sin x \left(2\cos x + 1\right) = 0'
        op: 'Przyrównujemy każdy czynnik do zera'
        why: 'Iloczyn dwóch liczb rzeczywistych jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden czynnik jest zerem. Z $2\cos x + 1 = 0$ (odjęcie $1$ i dzielenie przez $2$) mamy $\cos x = -\frac{1}{2}$.'
    final: '\sin x = 0 \qquad \text{lub} \qquad \cos x = -\frac{1}{2}'
  - label: 'Przypadek $\sin x = 0$'
    task: '\sin x = 0, \quad x \in [0,\; 2\pi]'
    idea: 'Sinus to druga współrzędna punktu na okręgu jednostkowym, więc jest zerem dla punktów na osi poziomej. W $[0,\; 2\pi]$ to oba końce przedziału i jego środek.'
    final: 'x \in \{0,\; \pi,\; 2\pi\}'
  - label: 'Przypadek $\cos x = -\frac{1}{2}$'
    task: '\cos x = -\frac{1}{2}, \quad x \in [0,\; 2\pi]'
    idea: 'Kąt odniesienia: $\cos \frac{\pi}{3} = \frac{1}{2}$. Cosinus jest ujemny w II i III ćwiartce, więc szukane kąty leżą symetrycznie wokół $\pi$ – o $\frac{\pi}{3}$ przed nim i za nim.'
    steps:
      - eq: 'x_1 = \pi - \frac{\pi}{3}, \qquad x_2 = \pi + \frac{\pi}{3}'
        op: 'Liczymy oba kąty'
    final: 'x \in \left\{\frac{2\pi}{3},\; \frac{4\pi}{3}\right\}'
result: 'Równanie ma w przedziale $[0,\; 2\pi]$ dokładnie pięć rozwiązań: $x \in \left\{0,\; \frac{2\pi}{3},\; \pi,\; \frac{4\pi}{3},\; 2\pi\right\}$.'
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
idea: 'Zbieramy trzy warunki i bierzemy ich część wspólną: (1) dwa różne pierwiastki – $\Delta > 0$; (2) oba pierwiastki niezerowe, bo dzielimy przez nie; (3) warunek z treści zapisany wzorami Viète''a. Współczynnik przy $x^2$ wynosi $1 \neq 0$, więc równanie jest zawsze kwadratowe, a dla $a = 1$, $b = -(m + 1)$, $c = m + 4$ wzory Viète''a dają $x_1 + x_2 = m + 1$ oraz $x_1 x_2 = m + 4$.'
parts:
  - label: 'Warunek 1: dwa różne pierwiastki'
    task: '\Delta = (m + 1)^2 - 4(m + 4) > 0'
    steps:
      - eq: '(m + 1)^2 - 4(m + 4) > 0'
        op: 'Rozwijamy nawiasy'
        why: 'Kwadrat sumy: $(m + 1)^2 = m^2 + 2m + 1$. Rozdzielność: $-4(m + 4) = -4m - 16$.'
      - eq: 'm^2 + 2m + 1 - 4m - 16 > 0'
        op: 'Redukujemy wyrazy podobne'
      - eq: 'm^2 - 2m - 15 > 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Liczby o sumie $2$ i iloczynie $-15$ to $5$ i $-3$ – to pierwiastki trójmianu, więc $m^2 - 2m - 15 = (m - 5)(m + 3)$.'
      - eq: '(m - 5)(m + 3) > 0'
        op: 'Odczytujemy znak'
        why: 'Parabola o ramionach w górę jest dodatnia na zewnątrz swoich pierwiastków $-3$ i $5$.'
    final: 'm \in (-\infty,\; -3) \cup (5,\; +\infty)'
  - label: 'Warunek 2: pierwiastki niezerowe'
    task: 'x_1 \neq 0 \;\text{ i }\; x_2 \neq 0'
    idea: 'Oba pierwiastki są niezerowe dokładnie wtedy, gdy ich iloczyn jest niezerowy – a iloczyn znamy ze wzorów Viète''a.'
    final: 'x_1 x_2 = m + 4 \neq 0 \iff m \neq -4'
  - label: 'Warunek 3: suma odwrotności'
    task: '\frac{1}{x_1} + \frac{1}{x_2} > \frac{1}{2}'
    steps:
      - eq: '\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2}'
        op: 'Podstawiamy wzory Viète''a'
        why: 'Po sprowadzeniu do wspólnego mianownika $x_1 x_2$ w liczniku stoi suma, a w mianowniku iloczyn pierwiastków – obie znamy, nie licząc samych pierwiastków.'
      - eq: '\frac{m + 1}{m + 4} > \frac{1}{2}'
        op: 'Przenosimy $\frac{1}{2}$ na lewą stronę (nie mnożymy przez $m + 4$!)'
        why: 'Znak $m + 4$ zależy od $m$, a mnożenie nierówności przez liczbę ujemną odwraca jej zwrot. Mnożenie przez $m + 4$ bez rozbicia na przypadki byłoby więc błędem – bezpiecznie jest porównać całość z zerem.'
      - eq: '\frac{m + 1}{m + 4} - \frac{1}{2} > 0'
        op: 'Sprowadzamy do wspólnego mianownika $2(m + 4)$'
      - eq: '\frac{2(m + 1) - (m + 4)}{2(m + 4)} > 0'
        op: 'Upraszczamy licznik'
        why: '$2m + 2 - m - 4 = m - 2$ – minus przed nawiasem zmienia znaki obu składników.'
      - eq: '\frac{m - 2}{2(m + 4)} > 0'
        op: 'Zastępujemy znak ilorazu znakiem iloczynu $(m - 2)(m + 4) > 0$'
        why: 'Iloraz i iloczyn dwóch liczb mają ten sam znak, a dodatni czynnik $2$ znaku nie zmienia. Parabola $(m - 2)(m + 4)$ o ramionach w górę jest dodatnia na zewnątrz miejsc zerowych $-4$ i $2$.'
    final: 'm \in (-\infty,\; -4) \cup (2,\; +\infty)'
  - label: 'Część wspólna warunków'
    task: '\Big((-\infty,\; -3) \cup (5,\; +\infty)\Big) \cap \Big((-\infty,\; -4) \cup (2,\; +\infty)\Big)'
    idea: 'Zaznaczamy przedziały na jednej osi. Po lewej $(-\infty,\; -3)$ i $(-\infty,\; -4)$ mają część wspólną $(-\infty,\; -4)$ – z otwartym końcem w $-4$, więc warunek 2 ($m \neq -4$) jest spełniony automatycznie. Po prawej $(5,\; +\infty)$ i $(2,\; +\infty)$ dają $(5,\; +\infty)$.'
    final: 'm \in (-\infty,\; -4) \cup (5,\; +\infty)'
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
parts:
  - label: 'a) Wartości parametru $c$'
    task: 'd(S, l) = r'
    idea: 'Prosta jest styczna do okręgu, gdy jej odległość od środka jest równa promieniowi – dotyka okręgu, nie wchodząc do środka. Z równania okręgu odczytujemy środek $S(3,\; -1)$ i promień $r = \sqrt{20} = 2\sqrt{5}$, a odległość punktu $(x_0, y_0)$ od prostej $Ax + By + C = 0$ to $\frac{\lvert Ax_0 + By_0 + C \rvert}{\sqrt{A^2 + B^2}}$.'
    steps:
      - eq: '\frac{\lvert 1 \cdot 3 - 2 \cdot (-1) + c \rvert}{\sqrt{1^2 + (-2)^2}} = 2\sqrt{5}'
        op: 'Upraszczamy licznik i mianownik'
        why: 'W liczniku $3 + 2 + c = c + 5$, w mianowniku $\sqrt{1 + 4} = \sqrt{5}$.'
      - eq: '\frac{\lvert c + 5 \rvert}{\sqrt{5}} = 2\sqrt{5}'
        op: 'Mnożymy obie strony przez $\sqrt{5}$'
        why: 'Po prawej $2\sqrt{5} \cdot \sqrt{5} = 2 \cdot 5 = 10$ – pierwiastek znika.'
      - eq: '\lvert c + 5 \rvert = 10'
        op: 'Rozbijamy na dwa przypadki: $c + 5 = 10$ lub $c + 5 = -10$'
        why: 'Wartość bezwzględna to odległość od zera, a o $10$ od zera są oddalone tylko $10$ i $-10$. Geometrycznie: dwie równoległe styczne po przeciwnych stronach okręgu.'
    final: 'c_1 = 5 \qquad \text{lub} \qquad c_2 = -15'
  - label: 'b) Punkt styczności dla większej wartości, $c = 5$'
    task: 'l_1\colon x - 2y + 5 = 0'
    idea: 'Promień poprowadzony do punktu styczności jest prostopadły do stycznej. Punkt styczności leży więc na prostej $k$ prostopadłej do $l_1$ i przechodzącej przez środek $S$ – szukamy przecięcia prostych $k$ i $l_1$.'
    steps:
      - text: 'Prosta $l_1$ ma współczynnik kierunkowy $\frac{1}{2}$, a proste $2x + y + D = 0$ – współczynnik $-2$; iloczyn $\frac{1}{2} \cdot (-2) = -1$, więc są do niej prostopadłe. Prosta $k$ ma przechodzić przez $S(3,\; -1)$:'
        eq: '2 \cdot 3 + (-1) + D = 0'
        op: 'Liczymy $6 - 1 = 5$'
      - eq: '5 + D = 0'
        op: 'Odejmujemy $5$ od obu stron'
      - eq: 'D = -5'
        op: 'Zapisujemy układ równań prostych $l_1$ i $k$'
        why: 'Prosta $k$ ma równanie $2x + y - 5 = 0$. Punkt styczności leży na obu prostych, więc spełnia oba równania naraz.'
      - eq: '\begin{cases} x - 2y = -5 \\ 2x + y = 5 \end{cases}'
        op: 'Mnożymy drugie równanie przez $2$ i dodajemy równania stronami'
        why: 'Po pomnożeniu drugie równanie to $4x + 2y = 10$. Składniki $-2y$ oraz $+2y$ się znoszą – zostaje równanie z samym $x$.'
      - eq: '5x = 5 \implies x = 1'
        op: 'Podstawiamy $x = 1$ do równania $2x + y = 5$'
      - eq: '2 \cdot 1 + y = 5 \implies y = 3'
    final: 'P(1,\; 3)'
result: 'Prosta $l$ jest styczna do okręgu $o$ dla $c = 5$ lub $c = -15$. Dla $c = 5$ punktem styczności jest $P(1,\; 3)$. Szybka kontrola na okręgu: $(1 - 3)^2 + (3 + 1)^2 = 4 + 16 = 20$ – punkt $P$ leży zarówno na stycznej $l_1$, jak i na okręgu $o$.'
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
parts:
  - label: 'a) Wzór funkcji i dziedzina'
    task: 'P(x)'
    idea: 'Objętość jest ustalona, więc wysokość zależy od boku podstawy: $x^2 h = 32$. Wstawiamy $h$ do wzoru na pole otwartego zbiornika – zostaje funkcja jednej zmiennej $x$.'
    steps:
      - eq: 'x^2 h = 32'
        op: 'Dzielimy obie strony przez $x^2$'
        why: 'Wolno, bo $x > 0$ – bok podstawy jest dodatni (wtedy automatycznie $h > 0$). Stąd dziedzina modelu $D = (0,\; +\infty)$.'
      - eq: 'h = \frac{32}{x^2}'
        op: 'Wstawiamy do wzoru na pole $P = x^2 + 4xh$'
        why: 'Zbiornik jest otwarty od góry: składa się z jednego dna $x^2$ i czterech ścian bocznych, każda o polu $xh$.'
      - eq: 'P(x) = x^2 + 4x \cdot \frac{32}{x^2}'
        op: 'Skracamy $x$'
        why: '$4x \cdot \frac{32}{x^2} = \frac{128x}{x^2} = \frac{128}{x}$ – jeden $x$ z licznika skraca się z jednym z mianownika.'
    final: 'P(x) = x^2 + \frac{128}{x}, \qquad x \in (0,\; +\infty)'
  - label: 'b) Wymiary i minimalne pole'
    task: 'P_{\min}'
    idea: '**Minimum jest tam, gdzie pochodna zmienia znak z $-$ na $+$**: funkcja przestaje maleć i zaczyna rosnąć. Gdy w całej dziedzinie jest tylko jedna taka zmiana, ten punkt daje najmniejszą wartość w ogóle – minimum globalne.'
    steps:
      - eq: 'P(x) = x^2 + 128x^{-1}'
        op: 'Różniczkujemy wzorem $(x^\alpha)'' = \alpha x^{\alpha - 1}$'
        why: 'Pochodna $x^2$ to $2x$, a pochodna $128x^{-1}$ to $128 \cdot (-1) x^{-2} = -\frac{128}{x^2}$.'
      - eq: 'P''(x) = 2x - \frac{128}{x^2}'
        op: 'Sprowadzamy do wspólnego mianownika $x^2$'
        why: '$2x = \frac{2x^3}{x^2}$ – rozszerzenie nie zmienia wartości.'
      - eq: 'P''(x) = \frac{2x^3 - 128}{x^2}'
        op: 'Rozkładamy licznik ze wzoru $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$'
        why: '$2x^3 - 128 = 2(x^3 - 64) = 2(x^3 - 4^3) = 2(x - 4)(x^2 + 4x + 16)$.'
      - eq: 'P''(x) = \frac{2(x - 4)(x^2 + 4x + 16)}{x^2}'
        op: 'Badamy znak w dziedzinie $x > 0$'
        why: 'Dla każdego $x > 0$ czynniki $2$, $x^2$ oraz $x^2 + 4x + 16$ (suma liczb dodatnich) są dodatnie, więc znak pochodnej jest taki sam jak znak czynnika $(x - 4)$.'
      - eq: '\begin{aligned} P''(x) < 0 &\iff x \in (0,\; 4) \\ P''(x) = 0 &\iff x = 4 \\ P''(x) > 0 &\iff x \in (4,\; +\infty) \end{aligned}'
        note: 'Funkcja $P$ jest ściśle malejąca w przedziale $(0,\; 4]$ i ściśle rosnąca w przedziale $[4,\; +\infty)$, więc w punkcie $x = 4\ \text{m}$ osiąga najmniejszą wartość w całej dziedzinie $(0,\; +\infty)$.'
        op: 'Podstawiamy $x = 4$ do wzorów na $h$ i na $P$'
      - eq: 'h = \frac{32}{4^2} = 2\ \text{m}, \qquad P(4) = 4^2 + \frac{128}{4} = 16 + 32'
    final: 'x = 4\ \text{m}, \quad h = 2\ \text{m}, \quad P_{\min} = 48\ \text{m}^2'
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
parts:
  - label: 'Część A: pole przekroju'
    task: 'P_{\triangle ABC''}'
    idea: 'Kąt nachylenia przekroju do podstawy mierzymy w płaszczyźnie prostopadłej do krawędzi $AB$: tworzą go wysokość podstawy $CM$ i wysokość przekroju $C''M$ ($M$ – środek $AB$; obie są prostopadłe do $AB$, druga z twierdzenia o trzech prostych prostopadłych). Z trójkąta prostokątnego $C''MC$ wyznaczamy $C''M$, a pole liczymy jako połowę podstawy razy wysokość.'
    steps:
      - text: 'Wysokość trójkąta równobocznego o boku $a = 4\sqrt{3}\ \text{cm}$ to $\frac{a\sqrt{3}}{2}$:'
        eq: '\lvert CM \rvert = \frac{4\sqrt{3} \cdot \sqrt{3}}{2} = 6\ \text{cm}'
        op: 'Zapisujemy cosinus kąta $30^\circ$ w trójkącie $C''MC$'
        why: '$CM$ leży przy kącie $30^\circ$, a $C''M$ jest przeciwprostokątną. Cosinus to przyprostokątna przyległa przez przeciwprostokątną: $\cos 30^\circ = \frac{\lvert CM \rvert}{\lvert C''M \rvert}$.'
      - eq: '\frac{\sqrt{3}}{2} = \frac{6}{\lvert C''M \rvert}'
        op: 'Mnożymy na krzyż'
        why: 'To mnożenie obu stron przez $2\lvert C''M \rvert$ – po obu stronach to samo, więc równość zostaje.'
      - eq: '\sqrt{3}\,\lvert C''M \rvert = 12'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
      - eq: '\lvert C''M \rvert = \frac{12}{\sqrt{3}}'
        op: 'Usuwamy niewymierność z mianownika'
        why: 'Rozszerzamy ułamek przez $\sqrt{3}$ (wartość się nie zmienia), a $\sqrt{3} \cdot \sqrt{3} = 3$.'
      - eq: '\lvert C''M \rvert = \frac{12\sqrt{3}}{3} = 4\sqrt{3}\ \text{cm}'
        op: 'Pole trójkąta $ABC''$: połowa podstawy razy wysokość'
        why: '$C''M \perp AB$, więc $C''M$ jest wysokością przekroju opuszczoną na bok $AB$. Iloczyn $4\sqrt{3} \cdot 4\sqrt{3} = 16 \cdot 3 = 48$ jest liczbą całkowitą.'
      - eq: 'P_{\triangle ABC''} = \frac{1}{2} \cdot 4\sqrt{3} \cdot 4\sqrt{3}'
    final: 'P_{\triangle ABC''} = 24\ \text{cm}^2'
  - label: 'Część B: prawdopodobieństwo wyniku pozytywnego'
    task: 'P(T^+)'
    idea: 'Oznaczmy: $W$ – czujnik wadliwy ($P(W) = 0{,}04$), $W''$ – sprawny ($P(W'') = 0{,}96$), $T^+$ – test pozytywny ($P(T^+ \mid W) = 0{,}90$, $P(T^+ \mid W'') = 0{,}05$). $W$ i $W''$ tworzą rozbicie, więc wynik pozytywny powstaje na dwóch rozłącznych ścieżkach – mnożymy wzdłuż gałęzi i dodajemy (twierdzenie o prawdopodobieństwie całkowitym).'
    steps:
      - eq: 'P(T^+) = P(W) \cdot P(T^+ \mid W) + P(W'') \cdot P(T^+ \mid W'')'
        op: 'Podstawiamy dane'
      - eq: 'P(T^+) = 0{,}04 \cdot 0{,}90 + 0{,}96 \cdot 0{,}05'
        op: 'Liczymy oba iloczyny'
        why: '$0{,}036$ to prawdziwe alarmy (czujnik wadliwy i test pozytywny), a $0{,}048$ – fałszywe (czujnik sprawny i test pozytywny).'
      - eq: 'P(T^+) = 0{,}036 + 0{,}048'
    final: 'P(T^+) = 0{,}084'
  - label: 'Część B: czy czujnik z alarmem jest wadliwy?'
    task: 'P(W \mid T^+)'
    idea: 'Reguła Bayesa: wiemy, że test dał alarm, więc zawężamy świat do wyników pozytywnych ($0{,}084$) i pytamy, jaką ich część stanowią prawdziwe alarmy ($0{,}036$).'
    steps:
      - eq: 'P(W \mid T^+) = \frac{P(W) \cdot P(T^+ \mid W)}{P(T^+)} = \frac{0{,}036}{0{,}084}'
        op: 'Mnożymy licznik i mianownik przez $1000$'
        why: 'Rozszerzenie nie zmienia wartości ułamka, a usuwa przecinki.'
      - eq: 'P(W \mid T^+) = \frac{36}{84}'
        op: 'Skracamy przez $12$'
        why: 'Największy wspólny dzielnik liczb $36 = 3 \cdot 12$ i $84 = 7 \cdot 12$ to $12$, więc po skróceniu ułamek jest nieskracalny.'
      - eq: 'P(W \mid T^+) = \frac{3}{7}'
        note: 'Zauważ ważny wniosek praktyczny: ponieważ wada jest rzadka ($4\%$), ponad połowa alarmów testu ($\frac{4}{7} \approx 57{,}1\%$) to fałszywe alarmy, dlatego pojedynczy wynik pozytywny wymaga zwykle drugiego testu weryfikującego.'
        op: 'Zamieniamy na procenty z dokładnością do $0{,}1$ punktu procentowego'
    final: 'P(W \mid T^+) = \frac{3}{7} \approx 42{,}9\%'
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
- **Błędy w zadaniach 1, 2, 3, 6, 9, 11** – wróć do *Powtórki przed maturą rozszerzoną cz. 1*. Odśwież zamianę podstawy logarytmu, nierówności wielomianowe i wymierne, zbieżność szeregu, wzory Viète'a oraz optymalizację z pochodną.
- **Błędy w zadaniach 4, 5, 8, 10, 12** – wróć do *Powtórki przed maturą rozszerzoną cz. 2*. Przećwicz twierdzenie cosinusów, kombinatorykę, równania trygonometryczne, okrąg, przekroje brył oraz regułę Bayesa.
- **Błędy w zadaniu 7** – wróć do lekcji *Wieloetapowe dowody matematyczne*. Skup się na wykorzystaniu założeń, zwijaniu do kwadratu i kompletności uzasadnienia.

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
    text: 'Sprawdź na konkretnej liczbie z otrzymanego przedziału, czy nierówność z parametrem naprawdę zachodzi, podstaw punkt styczności do obu równań i upewnij się, że odpowiadasz dokładnie na zadane pytanie (np. wymiary oraz pole, a nie wyłącznie bok $x$).'
done: 'Masz w ręku sprawdzoną strategię – teraz każdy kolejny arkusz będzie tylko szybszy i spokojniejszy!'
```

## Podsumowanie

- **Kompaktowy próbny arkusz pokazuje realny stan gotowości:** łączy zadania szybkie z zadaniami wieloetapowymi, w których liczy się zarówno poprawny pomysł, jak i kompletność założeń.
- **Punkty na maturze rozszerzonej zdobywa się za strukturę rozumowania:** dziedzina, warunek zbieżności szeregu, rozkład na czynniki bez gubienia rozwiązań oraz badanie znaku pochodnej są równie ważne jak końcowa liczba.
- **W zadaniach geometrycznych i probabilistycznych kluczowa jest pierwsza wizualizacja:** wyjęty trójkąt prostokątny z przekroju graniastosłupa i przejrzyste drzewko z hipotezami do reguły Bayesa eliminują większość pomyłek.
- **Model matematyczny warto oceniać krytycznie:** wynik z optymalizacji czy z reguły Bayesa ma sens dopiero po skonfrontowaniu go z założeniami praktycznymi (np. kosztem materiału czy rzadkością wady).
- **Każdy błąd w próbnym arkuszu jest darmową lekcją przed majem:** potraktuj tabelę diagnozy jako listę konkretnych tematów do powtórzenia, a nie jako wyrok.
