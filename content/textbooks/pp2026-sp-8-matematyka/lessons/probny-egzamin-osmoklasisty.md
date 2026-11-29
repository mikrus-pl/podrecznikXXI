---
title: "Próbny egzamin ósmoklasisty z matematyki"
requirements: ["kl7-8.1.2", "kl7-8.1.5", "kl7-8.1.9", "kl7-8.2.11", "kl7-8.2.12", "kl7-8.3.4", "kl7-8.3.7", "kl7-8.3.14", "kl7-8.4.4", "kl7-8.4.6"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz pełny, autentyczny próbny arkusz egzaminu ósmoklasisty wart 25 punktów (12 zadań zamkniętych + 5 otwartych),'
  - 'przećwiczysz zarządzanie czasem egzaminacyjnym i strategię zdobywania punktów w zadaniach otwartych,'
  - 'samodzielnie ocenisz swoją pracę według kryteriów punktacji i zaplanujesz ostatni szlif przed egzaminem.'
keywords: [egzamin ósmoklasisty, arkusz próbny, zadania zamknięte, zadania otwarte, kryteria punktacji, strategia egzaminacyjna]
---

## Twój próbny start przed egzaminem ósmoklasisty

Przed Tobą pełny, autentyczny próbny arkusz egzaminu ósmoklasisty z matematyki. Ma dokładnie taką samą punktację jak prawdziwy arkusz CKE:
- **Część I:** 12 zadań zamkniętych (w tym zadania jednokrotnego wyboru, typu Prawda/Fałsz oraz wielokrotnego wyboru) – po **1 pkt**, łącznie **12 pkt**.
- **Część II:** 5 zadań otwartych punktowanych kolejno za **2, 2, 3, 3 i 3 pkt** – łącznie **13 pkt**.
- **Razem do zdobycia: 25 punktów.**

Przygotuj czyste kartki na brudnopis, długopis z czarnym tuszem, linijkę i stoper. Na prawdziwym egzaminie masz **100 minut** – jeśli rozwiązujesz arkusz w warunkach domowych, spróbuj zmieścić się w tym czasie bez zaglądania do kalkulatora i podpowiedzi!

```steps
title: Jak mądrze rozłożyć 100 minut na prawdziwym egzaminie?
steps:
  - icon: '⏱️'
    title: 'Minuty 0–35: Część I (zadania zamknięte)'
    text: 'Przejdź sprawnie przez wszystkie zadania zamknięte. Stosuj **zasadę 2 minut**: jeśli jakieś zadanie Cię blokuje, zaznacz je kółkiem na marginesie i idź dalej – wrócisz do niego ze świeżą głową.'
  - icon: '✍️'
    title: 'Minuty 35–85: Część II (zadania otwarte)'
    text: 'Zapisuj czytelnie każdy krok: oznaczenie niewiadomej, wzór, obliczenia pośrednie, jednostki i wyraźną odpowiedź. Nawet jeśli zabraknie ostatniego rachunku, za poprawne etapy dostajesz punkty cząstkowe!'
  - icon: '🔍'
    title: 'Minuty 85–100: Kontrola i karta odpowiedzi'
    text: 'Wróć do pominiętych pytań, sprawdź znaki minus i jednostki, a na koniec spokojnie i uważnie przenieś odpowiedzi z Części I na kartę odpowiedzi. Nigdy nie zostawiaj pustego pytania zamkniętego!'
done: Stoper gotowy – zaczynam próbny egzamin!
```

## Część I: Zadania zamknięte (12 zadań × 1 pkt = 12 pkt)

Rozwiąż wszystkie 12 zadań na brudno, a następnie zaznacz wybrane odpowiedzi. Za każdą bezbłędną odpowiedź przyznaj sobie **1 punkt**.

```quiz
title: Arkusz próbny E8 – Część I (zadania 1–12)
questions:
  - question: 'Zadanie 1. Wartość wyrażenia $\frac{3^7 \cdot 9^2}{27^3}$ jest równa:'
    options:
      - text: '$9$'
        correct: true
      - text: '$3$'
        feedback: 'Sprawdź wykładniki po zamianie na podstawę $3$: $9^2 = 3^4$ i $27^3 = 3^9$, więc dostajemy $\frac{3^{11}}{3^9} = 3^2$.'
      - text: '$27$'
        feedback: 'Policz sumę wykładników w liczniku ($7 + 4 = 11$) i odejmij wykładnik mianownika ($9$): $11 - 9 = 2$.'
      - text: '$81$'
        feedback: '$3^2 = 9$, a nie $81$!'
    explanation: 'Zamieniamy na podstawę $3$: $\frac{3^7 \cdot (3^2)^2}{(3^3)^3} = \frac{3^7 \cdot 3^4}{3^9} = \frac{3^{11}}{3^9} = 3^2 = 9$.'
  - question: 'Zadanie 2 (Prawda/Fałsz). Oceń prawdziwość dwóch zdań. Zdanie I: $\sqrt{48} + \sqrt{27} = 7\sqrt{3}$. Zdanie II: Liczba $\sqrt{40}$ leży na osi liczbowej bliżej liczby $6$ niż liczby $7$.'
    options:
      - text: 'Zdanie I – PRAWDA, Zdanie II – PRAWDA'
        correct: true
      - text: 'Zdanie I – PRAWDA, Zdanie II – FAŁSZ'
        feedback: 'Sprawdź połowę przedziału między $6$ a $7$: $6{,}5^2 = 42{,}25 > 40$, więc $\sqrt{40} < 6{,}5$ – leży bliżej $6$!'
      - text: 'Zdanie I – FAŁSZ, Zdanie II – PRAWDA'
        feedback: 'Wyłącz czynniki przed pierwiastek: $\sqrt{48} = 4\sqrt{3}$ oraz $\sqrt{27} = 3\sqrt{3}$, razem $7\sqrt{3}$!'
      - text: 'Zdanie I – FAŁSZ, Zdanie II – FAŁSZ'
        feedback: 'Oba zdania są prawdziwe – sprawdź wyłączanie przed pierwiastek oraz porównanie $40$ z $6{,}5^2 = 42{,}25$.'
    explanation: 'I: $4\sqrt{3} + 3\sqrt{3} = 7\sqrt{3}$ (Prawda). II: $6^2 = 36$, $6{,}5^2 = 42{,}25$, a $40 < 42{,}25$, więc $\sqrt{40}$ leży bliżej $6$ (Prawda).'
  - question: 'Zadanie 3. Cena roweru została obniżona o $15\%$ i wynosi obecnie $1700\text{ zł}$. Ile kosztował rower przed obniżką?'
    options:
      - text: '$2000\text{ zł}$'
        correct: true
      - text: '$1955\text{ zł}$'
        feedback: 'Uwaga na pułapkę! Kwota $1955\text{ zł}$ to $1700 \cdot 1{,}15$, ale $1700\text{ zł}$ stanowi $85\%$ starej ceny – trzeba podzielić przez $0{,}85$!'
      - text: '$2150\text{ zł}$'
        feedback: 'Ułóż równanie $0{,}85x = 1700$ i oblicz $x = 1700 : 0{,}85$.'
      - text: '$1850\text{ zł}$'
        feedback: 'Sprawdź: po obniżce $1850\text{ zł}$ o $15\%$ wyszłoby $1572{,}50\text{ zł}$, a nie $1700\text{ zł}$.'
    explanation: 'Nowa cena stanowi $85\%$ ceny początkowej: $0{,}85x = 1700 \implies x = \frac{1700}{0{,}85} = 2000\text{ zł}$.'
  - question: 'Zadanie 4. Wartość iloczynu $0{,}0025 \cdot 4 \cdot 10^6$ jest równa:'
    options:
      - text: '$10^4$'
        correct: true
      - text: '$10^3$'
        feedback: 'Policz uważnie: $0{,}0025 \cdot 4 = 0{,}01 = 10^{-2}$, a $10^{-2} \cdot 10^6 = 10^4$.'
      - text: '$10^5$'
        feedback: '$0{,}0025 \cdot 4 = 0{,}01$ (dwie cyfry po przecinku, nie jedna), więc wykładnik zmniejsza się o $2$.'
      - text: '$10^6$'
        feedback: 'Mnożenie przez $0{,}01$ zmniejsza liczbę stukrotnie!'
    explanation: '$0{,}0025 \cdot 4 = 0{,}01 = 10^{-2}$. Następnie $10^{-2} \cdot 10^6 = 10^{6 - 2} = 10^4$.'
  - question: 'Zadanie 5 (Wybierz DWIE poprawne odpowiedzi). Dane jest wyrażenie $W = (x - 3)(2x + 4) - 2x^2$. Zaznacz wszystkie prawdziwe zdania opisujące wyrażenie $W$.'
    multiple: true
    options:
      - text: 'Po uproszczeniu wyrażenie ma postać $W = -2x - 12$.'
        correct: true
      - text: 'Dla $x = -5$ wartość wyrażenia $W$ jest równa $-2$.'
        correct: true
      - text: 'Po uproszczeniu wyrażenie ma postać $W = 2x - 12$.'
        feedback: 'Sprawdź wyrazy z $x$: $4x - 6x = -2x$, a nie $+2x$!'
      - text: 'Dla $x = 0$ wartość wyrażenia $W$ jest równa $12$.'
        feedback: 'Dla $x = 0$ mamy $(-3) \cdot 4 - 0 = -12$, a nie $+12$!'
    explanation: 'Wymnażamy: $W = 2x^2 + 4x - 6x - 12 - 2x^2 = -2x - 12$. Dla $x = -5$ dostajemy $-2(-5) - 12 = 10 - 12 = -2$.'
  - question: 'Zadanie 6. Rozwiązaniem równania $\frac{x - 2}{3} = \frac{x + 4}{5}$ jest liczba:'
    options:
      - text: '$11$'
        correct: true
      - text: '$1$'
        feedback: 'Pomnóż obie strony przez $15$: $5(x - 2) = 3(x + 4) \implies 5x - 10 = 3x + 12$.'
      - text: '$-11$'
        feedback: 'Sprawdź znak po przeniesieniu $-10$ na prawą stronę: $2x = 12 + 10 = 22$, czyli $x = 11$.'
      - text: '$7$'
        feedback: 'Podstaw $x = 7$: $\frac{5}{3} \neq \frac{11}{5}$.'
    explanation: 'Mnożąc „na krzyż” (lub przez $15$), dostajemy $5(x - 2) = 3(x + 4) \implies 5x - 10 = 3x + 12 \implies 2x = 22 \implies x = 11$.'
  - question: 'Zadanie 7 (Prawda/Fałsz). W trójkącie równoramiennym jeden z kątów wewnętrznych ma miarę $100^\circ$. Oceń prawdziwość zdań. Zdanie I: Każdy z pozostałych dwóch kątów tego trójkąta ma miarę $40^\circ$. Zdanie II: Ten trójkąt ma środek symetrii.'
    options:
      - text: 'Zdanie I – PRAWDA, Zdanie II – FAŁSZ'
        correct: true
      - text: 'Zdanie I – PRAWDA, Zdanie II – PRAWDA'
        feedback: 'Żaden trójkąt nie ma środka symetrii – po obrocie o $180^\circ$ wierzchołek wskazuje w przeciwną stronę! Trójkąt równoramienny ma oś symetrii, a nie środek.'
      - text: 'Zdanie I – FAŁSZ, Zdanie II – FAŁSZ'
        feedback: 'Trójkąt nie może mieć dwóch kątów po $100^\circ$, więc $100^\circ$ leży między ramionami, a kąty przy podstawie mają po $\frac{180^\circ - 100^\circ}{2} = 40^\circ$!'
      - text: 'Zdanie I – FAŁSZ, Zdanie II – PRAWDA'
        feedback: 'Sprawdź sumę kątów trójkąta ($100^\circ + 40^\circ + 40^\circ = 180^\circ$) oraz przypomnij sobie, czy trójkąt może mieć środek symetrii.'
    explanation: 'Kąt $100^\circ$ musi leżeć między ramionami, więc kąty przy podstawie mają po $40^\circ$ (Prawda). Żaden trójkąt nie jest środkowosymetryczny (Fałsz).'
  - question: 'Zadanie 8. Przekątna kwadratu ma długość $8\sqrt{2}\text{ cm}$. Obwód tego kwadratu jest równy:'
    options:
      - text: '$32\text{ cm}$'
        correct: true
      - text: '$16\text{ cm}$'
        feedback: 'Bok kwadratu ma $8\text{ cm}$, a kwadrat ma cztery boki: $4 \cdot 8 = 32\text{ cm}$.'
      - text: '$32\sqrt{2}\text{ cm}$'
        feedback: 'Przekątna to $a\sqrt{2} = 8\sqrt{2}\text{ cm}$, więc sam bok $a = 8\text{ cm}$ (już bez pierwiastka!).'
      - text: '$64\text{ cm}$'
        feedback: 'Liczba $64\text{ cm}^2$ to pole kwadratu, a zadanie pyta o obwód!'
    explanation: 'Ze wzoru na przekątną kwadratu $a\sqrt{2} = 8\sqrt{2}$ mamy $a = 8\text{ cm}$. Stąd $Obw = 4 \cdot 8 = 32\text{ cm}$.'
  - question: 'Zadanie 9. Pole pewnego koła jest równe $36\pi\text{ cm}^2$. Długość okręgu ograniczającego to koło wynosi:'
    options:
      - text: '$12\pi\text{ cm}$'
        correct: true
      - text: '$6\pi\text{ cm}$'
        feedback: 'Promień wynosi $r = 6\text{ cm}$, ale długość okręgu to $2\pi r = 2 \cdot 6\pi = 12\pi\text{ cm}$!'
      - text: '$18\pi\text{ cm}$'
        feedback: 'Wyznacz promień z $\pi r^2 = 36\pi \implies r = 6\text{ cm}$, a następnie wstaw do $L = 2\pi r$.'
      - text: '$72\pi\text{ cm}$'
        feedback: 'Z równości $r^2 = 36$ dostajemy $r = 6\text{ cm}$, a nie $r = 36\text{ cm}$!'
    explanation: 'Ze wzoru $\pi r^2 = 36\pi$ mamy $r^2 = 36 \implies r = 6\text{ cm}$. Wtedy $L = 2\pi r = 12\pi\text{ cm}$.'
  - question: 'Zadanie 10. Suma długości wszystkich krawędzi sześcianu wynosi $60\text{ cm}$. Objętość tego sześcianu jest równa:'
    options:
      - text: '$125\text{ cm}^3$'
        correct: true
      - text: '$150\text{ cm}^3$'
        feedback: 'Liczba $150\text{ cm}^2$ to pole powierzchni całkowitej sześcianu ($6 \cdot 25$), a pytanie dotyczy objętości ($5^3$)!'
      - text: '$216\text{ cm}^3$'
        feedback: 'Sześcian ma $12$ krawędzi (a nie $10$), więc jedna krawędź ma $60 : 12 = 5\text{ cm}$.'
      - text: '$1000\text{ cm}^3$'
        feedback: 'Podziel $60\text{ cm}$ przez $12$ krawędzi sześcianu – dostaniesz $a = 5\text{ cm}$, nie $10\text{ cm}$.'
    explanation: 'Sześcian ma $12$ równych krawędzi: $12a = 60 \implies a = 5\text{ cm}$. Objętość wynosi $V = 5^3 = 125\text{ cm}^3$.'
  - question: 'Zadanie 11. Przez sześć kolejnych dni mierzono temperaturę w południe i zapisano wyniki: $14^\circ\text{C}$, $18^\circ\text{C}$, $12^\circ\text{C}$, $15^\circ\text{C}$, $22^\circ\text{C}$, $15^\circ\text{C}$. Ile wynoszą średnia arytmetyczna oraz mediana tych temperatur?'
    options:
      - text: 'Średnia: $16^\circ\text{C}$, mediana: $15^\circ\text{C}$'
        correct: true
      - text: 'Średnia: $16^\circ\text{C}$, mediana: $13{,}5^\circ\text{C}$'
        feedback: 'Przed wyznaczeniem mediany trzeba uporządkować dane rosnąco: $12, 14, 15, 15, 18, 22$!'
      - text: 'Średnia: $15^\circ\text{C}$, mediana: $16^\circ\text{C}$'
        feedback: 'Sprawdź kolejność: suma temperatur to $96$, więc średnia wynosi $96 : 6 = 16^\circ\text{C}$, a dwie środkowe wartości to $15$ i $15$.'
      - text: 'Średnia: $16^\circ\text{C}$, mediana: $16^\circ\text{C}$'
        feedback: 'Po uporządkowaniu $12, 14, \mathbf{15, 15}, 18, 22$ mediana to $15^\circ\text{C}$.'
    explanation: 'Suma wynosi $14 + 18 + 12 + 15 + 22 + 15 = 96$, więc średnia to $\frac{96}{6} = 16^\circ\text{C}$. Uporządkowane dane: $12, 14, 15, 15, 18, 22$, więc mediana to $15^\circ\text{C}$.'
  - question: 'Zadanie 12. W urnie jest $20$ kul ponumerowanych kolejnymi liczbami naturalnymi od $1$ do $20$. Losujemy jedną kulę. Jakie jest prawdopodobieństwo, że numer wylosowanej kuli jest podzielny przez $3$?'
    options:
      - text: '$\frac{3}{10}$'
        correct: true
      - text: '$\frac{1}{3}$'
        feedback: 'Liczba $20$ nie dzieli się przez $3$, więc wielokrotności trójki nie stanowią dokładnie jednej trzeciej – wypisz je!'
      - text: '$\frac{7}{20}$'
        feedback: 'Policz wielokrotności trójki od $1$ do $20$: $3, 6, 9, 12, 15, 18$ – jest ich dokładnie $6$, nie $7$.'
      - text: '$\frac{1}{4}$'
        feedback: 'Prawdopodobieństwo $\frac{5}{20} = \frac{1}{4}$ dotyczy liczb podzielnych przez $4$.'
    explanation: 'Wielokrotności liczby $3$ w zbiorze od $1$ do $20$ to: $3, 6, 9, 12, 15, 18$ ($6$ liczb). Zatem $P = \frac{6}{20} = \frac{3}{10}$.'
```

## Część II: Zadania otwarte (5 zadań = 13 pkt)

Rozwiąż każde zadanie dokładnie na kartce, zanim odsłonisz rozwiązanie i kryteria oceniania. Następnie uczciwie przyznaj sobie punkty według klucza!

```reveal
title: Zadanie 13 (0–2 pkt) – Dowód algebraiczny
prompt: 'Wykaż, że dla każdej liczby całkowitej $n$ wartość wyrażenia $(n + 5)(n + 2) - (n - 1)(n - 4)$ jest podzielna przez $6$.'
hint: 'Wymnóż osobno oba iloczyny dwumianów, zachowaj nawias po znaku minus, zredukuj wyrazy podobne i wyłącz $6$ przed nawias.'
answer: |-
  **Rozwiązanie wzorcowe:**
  Przekształcamy dane wyrażenie:
  $$(n + 5)(n + 2) - (n - 1)(n - 4) = (n^2 + 2n + 5n + 10) - (n^2 - 4n - n + 4)$$
  $$= (n^2 + 7n + 10) - (n^2 - 5n + 4) = n^2 + 7n + 10 - n^2 + 5n - 4 = 12n + 6$$

  Wyłączamy czynnik $6$ przed nawias:
  $$12n + 6 = 6(2n + 1)$$

  Ponieważ $n$ jest liczbą całkowitą, wyrażenie $2n + 1$ również jest liczbą całkowitą. Zatem wartość całego wyrażenia jest wielokrotnością liczby $6$, czyli dzieli się przez $6$. Co należało wykazać.

  **Kryteria punktacji (2 pkt):**
  - **1 pkt** – poprawne wymnożenie obu iloczynów dwumianów i doprowadzenie wyrażenia do postaci $12n + 6$.
  - **2 pkt** – zapis w postaci $6(2n + 1)$ oraz jednoznaczny wniosek uzasadniający podzielność przez $6$ (odwołanie do tego, że $2n + 1$ jest liczbą całkowitą).
```

```reveal
title: Zadanie 14 (0–2 pkt) – Porównanie promocji w dwóch sklepach
prompt: 'Plecak sportowy w sklepie A kosztuje $240\text{ zł}$, a dla klientów z kartą rabatową przysługuje zniżka $15\%$. Ten sam plecak w sklepie B kosztuje $250\text{ zł}$, ale sklep najpierw obniżył jego cenę o $10\%$, a później dodatkowo obniżył nową cenę jeszcze o $10\%$. W którym sklepie zakup plecaka jest tańszy i o ile złotych?'
hint: 'W sklepie B dwie kolejne obniżki po $10\%$ to NIE jest jedna obniżka o $20\%$! Policz je krok po kroku.'
answer: |-
  **Rozwiązanie wzorcowe:**
  - **Sklep A:** po rabacie $15\%$ cena wynosi $85\%$ ceny wyjściowej:
    $$240 \cdot 0{,}85 = 240 - 36 = 204\text{ zł}$$
  - **Sklep B:**
    - po pierwszej obniżce o $10\%$: $250 \cdot 0{,}9 = 225\text{ zł}$,
    - po drugiej obniżce o $10\%$ (od kwoty $225\text{ zł}$): $225 \cdot 0{,}9 = 225 - 22{,}50 = 202{,}50\text{ zł}$.
  - **Porównanie cen:**
    $$204\text{ zł} - 202{,}50\text{ zł} = 1{,}50\text{ zł}$$

  **Odpowiedź:** Zakup plecaka jest tańszy w sklepie B o $1{,}50\text{ zł}$.

  **Kryteria punktacji (2 pkt):**
  - **1 pkt** – poprawne obliczenie ceny końcowej plecaka w sklepie A ($204\text{ zł}$) ORAZ po pierwszej obniżce w sklepie B ($225\text{ zł}$), albo bezbłędne obliczenie ceny końcowej w sklepie B ($202{,}50\text{ zł}$).
  - **2 pkt** – poprawne obliczenie obu cen końcowych, obliczenie różnicy i pełna odpowiedź (sklep B, taniej o $1{,}50\text{ zł}$).
```

```reveal
title: Zadanie 15 (0–3 pkt) – Zadanie tekstowe z równaniem
prompt: 'Zuzia, Filip i Kacper brali udział w szkolnym konkursie przyrodniczym i zdobyli razem $168$ punktów. Filip zdobył o $12$ punktów więcej niż Zuzia, a Kacper zdobył tyle punktów, ile wynosi $\frac{3}{4}$ łącznej liczby punktów Zuzi i Filipa. Ile punktów zdobyła każda z tych osób?'
hint: 'Oznacz liczbę punktów Zuzi przez $x$. Zapisz punkty Filipa, ich sumę oraz $\frac{3}{4}$ tej sumy dla Kacpra.'
answer: |-
  **Rozwiązanie wzorcowe:**
  Oznaczmy przez $x$ liczbę punktów zdobytych przez Zuzię. Wtedy:
  - Zuzia: $x$,
  - Filip: $x + 12$,
  - Zuzia i Filip razem: $2x + 12$,
  - Kacper: $\frac{3}{4}(2x + 12)$.

  Układamy równanie z warunku sumy wszystkich punktów:
  $$(2x + 12) + \frac{3}{4}(2x + 12) = 168$$

  Mnożymy obie strony równania przez $4$:
  $$4(2x + 12) + 3(2x + 12) = 672$$
  $$7(2x + 12) = 672$$
  Dzielimy obie strony przez $7$:
  $$2x + 12 = 96 \implies 2x = 84 \implies x = 42$$

  Obliczamy punkty pozostałych osób:
  - Zuzia: $42\text{ pkt}$,
  - Filip: $42 + 12 = 54\text{ pkt}$,
  - Kacper: $\frac{3}{4} \cdot (42 + 54) = \frac{3}{4} \cdot 96 = 72\text{ pkt}$.

  **Sprawdzenie:** $42 + 54 + 72 = 168\text{ pkt}$.
  **Odpowiedź:** Zuzia zdobyła $42$ punkty, Filip $54$ punkty, a Kacper $72$ punkty.

  **Kryteria punktacji (3 pkt):**
  - **1 pkt** – poprawne wyrażenie liczby punktów wszystkich trzech osób za pomocą jednej zmiennej i zapisanie poprawnego równania.
  - **2 pkt** – poprawne rozwiązanie równania ($x = 42$).
  - **3 pkt** – obliczenie liczby punktów wszystkich trzech osób i sformułowanie pełnej odpowiedzi.
```

```reveal
title: Zadanie 16 (0–3 pkt) – Trapez równoramienny i podwójny Pitagoras
prompt: 'W trapezie równoramiennym $ABCD$ dłuższa podstawa $AB$ ma długość $14\text{ cm}$, krótsza podstawa $CD$ ma długość $4\text{ cm}$, a każde ramię ma długość $13\text{ cm}$. Oblicz pole tego trapezu oraz długość jego przekątnej $AC$.'
hint: 'Opuść dwie wysokości z wierzchołków $C$ i $D$ na dłuższą podstawę $AB$. Powstaną dwa przystające trójkąty prostokątne po bokach oraz prostokąt w środku.'
answer: |-
  **Rozwiązanie wzorcowe:**
  Opuszczamy wysokości $DE$ i $CF$ na podstawę $AB$. Ponieważ trapez jest równoramienny, odcinki przy wierzchołkach podstawy są równe:
  $$\lvert AE \rvert = \lvert FB \rvert = \frac{14 - 4}{2} = 5\text{ cm}$$

  W trójkącie prostokątnym $FBC$ z twierdzenia Pitagorasa obliczamy wysokość $h = \lvert CF \rvert$:
  $$h^2 + 5^2 = 13^2 \implies h^2 = 169 - 25 = 144 \implies h = 12\text{ cm}$$

  Obliczamy pole trapezu:
  $$P = \frac{(14 + 4) \cdot 12}{2} = 9 \cdot 12 = 108\text{ cm}^2$$

  Aby wyznaczyć długość przekątnej $AC$, rozważamy trójkąt prostokątny $AFC$, w którym $\lvert CF \rvert = 12\text{ cm}$ oraz $\lvert AF \rvert = 14 - 5 = 9\text{ cm}$. Z twierdzenia Pitagorasa:
  $$\lvert AC \rvert^2 = 9^2 + 12^2 = 81 + 144 = 225 \implies \lvert AC \rvert = 15\text{ cm}$$

  **Odpowiedź:** Pole trapezu wynosi $108\text{ cm}^2$, a długość przekątnej $AC$ jest równa $15\text{ cm}$.

  **Kryteria punktacji (3 pkt):**
  - **1 pkt** – wyznaczenie odcinka $\lvert FB \rvert = 5\text{ cm}$ i obliczenie wysokości trapezu $h = 12\text{ cm}$.
  - **2 pkt** – poprawne obliczenie pola trapezu ($108\text{ cm}^2$).
  - **3 pkt** – wyznaczenie $\lvert AF \rvert = 9\text{ cm}$, zastosowanie twierdzenia Pitagorasa i obliczenie długości przekątnej $\lvert AC \rvert = 15\text{ cm}$.
```

```reveal
title: Zadanie 17 (0–3 pkt) – Ostrosłup prawidłowy czworokątny w praktyce
prompt: 'Ozdobna świeca parafinowa ma kształt ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 16\text{ cm}$ i wysokości ściany bocznej $h_b = 17\text{ cm}$. a) Oblicz pole powierzchni całkowitej tej świecy. b) Oblicz objętość świecy i sprawdź, czy do jej odlania wystarczy $1\text{ kg}$ parafiny, jeśli $1\text{ cm}^3$ parafiny waży $0{,}9\text{ g}$.'
hint: 'Do objętości potrzebna jest wysokość bryły $H$, a NIE wysokość ściany bocznej $h_b$! Wyznacz $H$ z trójkąta prostokątnego o przyprostokątnych $\frac{a}{2} = 8\text{ cm}$ oraz $H$.'
answer: |-
  **Rozwiązanie wzorcowe:**
  **a)** Pole podstawy (kwadratu o boku $16\text{ cm}$):
  $$P_p = 16^2 = 256\text{ cm}^2$$
  Pole powierzchni bocznej (cztery przystające trójkąty o podstawie $16\text{ cm}$ i wysokości $17\text{ cm}$):
  $$P_b = 4 \cdot \frac{16 \cdot 17}{2} = 32 \cdot 17 = 544\text{ cm}^2$$
  Pole powierzchni całkowitej:
  $$P_c = 256 + 544 = 800\text{ cm}^2$$

  **b)** Wyznaczamy wysokość bryły $H$ z twierdzenia Pitagorasa ($\frac{a}{2} = 8\text{ cm}$, $h_b = 17\text{ cm}$):
  $$H^2 + 8^2 = 17^2 \implies H^2 = 289 - 64 = 225 \implies H = 15\text{ cm}$$
  Objętość ostrosłupa:
  $$V = \frac{1}{3} P_p \cdot H = \frac{1}{3} \cdot 256 \cdot 15 = 256 \cdot 5 = 1280\text{ cm}^3$$
  Masa potrzebnej parafiny:
  $$m = 1280 \cdot 0{,}9\text{ g} = 1152\text{ g} = 1{,}152\text{ kg}$$
  Ponieważ $1{,}152\text{ kg} > 1\text{ kg}$, $1\text{ kg}$ parafiny nie wystarczy (brakuje $152\text{ g}$).

  **Odpowiedź:** Pole powierzchni całkowitej świecy wynosi $800\text{ cm}^2$, jej objętość to $1280\text{ cm}^3$, a $1\text{ kg}$ parafiny nie wystarczy do odlania świecy.

  **Kryteria punktacji (3 pkt):**
  - **1 pkt** – poprawne obliczenie pola powierzchni całkowitej ($800\text{ cm}^2$).
  - **2 pkt** – wyznaczenie wysokości bryły ($H = 15\text{ cm}$) oraz objętości ($1280\text{ cm}^3$).
  - **3 pkt** – poprawne obliczenie masy parafiny ($1152\text{ g} = 1{,}152\text{ kg}$), porównanie z $1\text{ kg}$ i jednoznaczna odpowiedź.
```

## Skala samooceny i plan ostatniego szlifu

Zsumuj punkty z Części I (maks. 12 pkt) oraz z Części II (maks. 13 pkt) i sprawdź swój wynik w tabeli:

| Zdobyte punkty | Wynik procentowy | Co to oznacza i jaki jest najlepszy krok przed egzaminem? |
| :---: | :---: | :--- |
| **22–25 pkt** | **88%–100%** | Znakomita forma! Szlifuj już tylko tempo pracy i nawyk podwójnego sprawdzania znaków oraz jednostek. |
| **17–21 pkt** | **68%–84%** | Bardzo mocna podstawa! Sprawdź, z którego działu pochodziły utracone punkty, i powtórz dokładnie tę jedną lekcję powtórkową. |
| **12–16 pkt** | **48%–64%** | Dobry fundament, a kilka prostych korekt szybko podniesie wynik o 20–30%! Przeanalizuj każdy błąd z kluczem i rozwiąż ponownie zadania otwarte. |
| **0–11 pkt** | **0%–44%** | Świetny moment na spokojny plan naprawczy – nie panikuj! Zacznij od najpewniejszych punktów: procentów, potęg, równań i wzorów z geometrii. |

### Mapa szybkiego powrotu do tematów

Jeśli uciekły punkty w konkretnych zadaniach, dokładnie wiesz, dokąd wrócić:
- **Zadania 1, 2, 3, 4, 14** – wróć do lekcji *Powtórka przed egzaminem: liczby, procenty, potęgi i pierwiastki*.
- **Zadania 5, 6, 15** – wróć do lekcji *Powtórka przed egzaminem: algebra, wzory i równania*.
- **Zadanie 13** – wróć do lekcji *Jak napisać przekonujący dowód matematyczny?*.
- **Zadania 7, 8, 9, 10, 16, 17** – wróć do lekcji *Powtórka przed egzaminem: geometria płaska, koło i bryły*.
- **Zadania 11, 12** – wróć do lekcji *Powtórka przed egzaminem: dane, wykresy i prawdopodobieństwo*.

```callout
kind: wskazowka
title: Ostatni wieczór przed egzaminem
text: |-
  Dzień przed egzaminem NIE ucz się nowych tematów do północy. Przejrzyj przez 20 minut kartkę z najważniejszymi wzorami (trójkąty szczególne, pole koła, objętość ostrosłupa, procenty), spakuj dwa sprawdzone czarne długopisy i linijkę, a potem po prostu dobrze się wyśpij. Wypoczęty mózg wyłapuje błędy rachunkowe znacznie lepiej niż zmęczony!
```

## Podsumowanie

- **Próbny arkusz** oswaja z prawdziwą strukturą egzaminu ósmoklasisty (12 zadań zamkniętych + 5 zadań otwartych, łącznie 25 punktów) i uczy zarządzania czasem.
- W **zadaniach otwartych** punkty zdobywa się etapami – zawsze zapisuj wzory, oznaczenia, obliczenia pośrednie oraz pełną odpowiedź z jednostkami.
- Każdy błąd na próbnym egzaminie to **darmowa lekcja**, która chroni przed identyczną wpadką na właściwym arkuszu.
- Masz za sobą cały materiał matematyki szkoły podstawowej – wejdź na salę spokojnie, czytaj polecenia do końca i zaufaj swojej pracy!
