---
title: "Próbny egzamin ósmoklasisty z matematyki"
requirements: ["kl7-8.V.5", "kl7-8.I.2", "kl7-8.II.5", "kl7-8.VI.3", "kl7-8.VI.4", "kl7-8.VIII.7", "kl7-8.XI.2", "kl7-8.XIII.3", "kl7-8.XIV.3", "kl7-8.XII.2"]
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
    explanation: |
      Zamieniamy wszystkie potęgi na wspólną podstawę $3$:

      $$
      \frac{3^7 \cdot (3^2)^2}{(3^3)^3}
      $$

      Mnożymy wykładniki w potęgach potęg:

      $$
      \frac{3^7 \cdot 3^4}{3^9}
      $$

      Dodajemy wykładniki w liczniku, a potem odejmujemy wykładnik mianownika:

      $$
      \frac{3^{11}}{3^9} = 3^2 = 9
      $$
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
    explanation: |
      **Zdanie I:** wyłączamy czynniki przed znak pierwiastka ($\sqrt{48} = 4\sqrt{3}$ oraz $\sqrt{27} = 3\sqrt{3}$):

      $$
      4\sqrt{3} + 3\sqrt{3} = 7\sqrt{3}
      $$

      Zdanie I jest prawdziwe.

      **Zdanie II:** porównujemy $40$ z kwadratem środka przedziału ($6{,}5$):

      $$
      6^2 = 36, \qquad 6{,}5^2 = 42{,}25
      $$

      Ponieważ $40 < 42{,}25$, mamy $\sqrt{40} < 6{,}5$, więc $\sqrt{40}$ leży bliżej liczby $6$ (Prawda).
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
    explanation: |
      Po obniżce o $15\%$ nowa cena stanowi $85\%$ ceny początkowej $x$:

      $$
      0{,}85x = 1700
      $$

      Dzielimy obie strony przez $0{,}85$:

      $$
      x = \frac{1700}{0{,}85} = 2000\text{ zł}
      $$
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
    explanation: |
      Najpierw mnożymy pierwsze dwa czynniki i zapisujemy wynik jako potęgę dziesiątki:

      $$
      0{,}0025 \cdot 4 = 0{,}01 = 10^{-2}
      $$

      Łączymy potęgi dziesiątki, dodając wykładniki:

      $$
      10^{-2} \cdot 10^6 = 10^4
      $$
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
    explanation: |
      Wymnażamy nawiasy i redukujemy wyrazy podobne:

      $$
      W = 2x^2 + 4x - 6x - 12 - 2x^2
      $$

      $$
      W = -2x - 12
      $$

      Podstawiamy $x = -5$:

      $$
      -2 \cdot (-5) - 12 = 10 - 12 = -2
      $$
  - question: 'Zadanie 6. Rozwiązaniem równania $\frac{x - 2}{3} = \frac{x + 4}{5}$ jest liczba:'
    options:
      - text: '$11$'
        correct: true
      - text: '$1$'
        feedback: 'Pomnóż obie strony przez $15$: po wymnożeniu $5(x - 2) = 3(x + 4)$ dostajesz $5x - 10 = 3x + 12$.'
      - text: '$-11$'
        feedback: 'Sprawdź znak po przeniesieniu $-10$ na prawą stronę: $2x = 12 + 10 = 22$, czyli $x = 11$.'
      - text: '$7$'
        feedback: 'Podstaw $x = 7$: $\frac{5}{3} \neq \frac{11}{5}$.'
    explanation: |
      Mnożymy obie strony równania przez $15$ (lub „na krzyż”):

      $$
      5(x - 2) = 3(x + 4)
      $$

      Opuszczamy nawiasy:

      $$
      5x - 10 = 3x + 12
      $$

      Przenosimy $3x$ na lewą stronę, a $-10$ na prawą:

      $$
      2x = 22
      $$

      Dzielimy obie strony przez $2$:

      $$
      x = 11
      $$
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
    explanation: |
      Ze wzoru na przekątną kwadratu wyznaczamy bok $a$:

      $$
      a\sqrt{2} = 8\sqrt{2}\text{ cm}
      $$

      $$
      a = 8\text{ cm}
      $$

      Obliczamy obwód kwadratu:

      $$
      \text{Obw} = 4 \cdot 8\text{ cm} = 32\text{ cm}
      $$
  - question: 'Zadanie 9. Pole pewnego koła jest równe $36\pi\text{ cm}^2$. Długość okręgu ograniczającego to koło wynosi:'
    options:
      - text: '$12\pi\text{ cm}$'
        correct: true
      - text: '$6\pi\text{ cm}$'
        feedback: 'Promień wynosi $r = 6\text{ cm}$, ale długość okręgu to $2\pi r = 2 \cdot 6\pi = 12\pi\text{ cm}$!'
      - text: '$18\pi\text{ cm}$'
        feedback: 'Najpierw z równania $\pi r^2 = 36\pi$ wyznacz promień $r = 6\text{ cm}$, a następnie wstaw go do $L = 2\pi r$.'
      - text: '$72\pi\text{ cm}$'
        feedback: 'Z równości $r^2 = 36$ dostajemy $r = 6\text{ cm}$, a nie $r = 36\text{ cm}$!'
    explanation: |
      Z równania na pole koła wyznaczamy promień:

      $$
      \pi r^2 = 36\pi
      $$

      $$
      r^2 = 36
      $$

      $$
      r = 6\text{ cm}
      $$

      Obliczamy długość okręgu:

      $$
      L = 2\pi \cdot 6\text{ cm} = 12\pi\text{ cm}
      $$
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
    explanation: |
      Sześcian ma $12$ równych krawędzi, więc obliczamy długość jednej krawędzi:

      $$
      12a = 60\text{ cm}
      $$

      $$
      a = 5\text{ cm}
      $$

      Obliczamy objętość sześcianu:

      $$
      V = 5^3 = 125\text{ cm}^3
      $$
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
    explanation: |
      Najpierw sumujemy wszystkie sześć pomiarów:

      $$
      14 + 18 + 12 + 15 + 22 + 15 = 96
      $$

      Dzielimy sumę przez $6$, aby otrzymać średnią:

      $$
      \frac{96}{6} = 16^\circ\text{C}
      $$

      Po uporządkowaniu danych rosnąco ($12, 14, 15, 15, 18, 22$) dwie środkowe wartości to $15$ i $15$, więc mediana wynosi $15^\circ\text{C}$.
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
intro: '**Rozwiązanie wzorcowe.**'
idea: 'Liczba dzieli się przez $6$, gdy da się ją zapisać jako $6 \cdot (\text{liczba całkowita})$. Plan: wymnażamy nawiasy (każdy wyraz z każdym), redukujemy wyrazy podobne i wyłączamy $6$ przed nawias.'
steps:
  - eq: '(n + 5)(n + 2) - (n - 1)(n - 4)'
    op: 'Wymnażamy każdy iloczyn – każdy wyraz z każdym'
    why: 'To rozdzielność mnożenia: $(n + 5)(n + 2) = n \cdot n + n \cdot 2 + 5 \cdot n + 5 \cdot 2$. Drugi iloczyn zostawiamy w nawiasie, bo stoi przed nim minus – odejmujemy go w całości.'
  - eq: '(n^2 + 2n + 5n + 10) - (n^2 - 4n - n + 4)'
    op: 'Redukujemy wyrazy podobne w każdym nawiasie'
    why: '$2n + 5n = 7n$ – to $2$ i $5$ „sztuk” tego samego $n$; podobnie $-4n - n = -5n$. W drugim nawiasie $(-1) \cdot (-4) = 4$, bo iloczyn dwóch liczb ujemnych jest dodatni.'
  - eq: '(n^2 + 7n + 10) - (n^2 - 5n + 4)'
    op: 'Opuszczamy drugi nawias, zmieniając znaki'
    why: 'Odjęcie całego nawiasu to odjęcie każdego jego wyrazu: odjąć $-5n$ to dodać $5n$, a odjąć $4$ to dodać $-4$. Dlatego każdy znak w nawiasie zmienia się na przeciwny.'
  - eq: 'n^2 + 7n + 10 - n^2 + 5n - 4'
    op: 'Redukujemy: $n^2 - n^2 = 0$, $7n + 5n = 12n$, $10 - 4 = 6$'
  - eq: '12n + 6'
    op: 'Wyłączamy $6$ przed nawias'
    why: '$12n = 6 \cdot 2n$, a $6 = 6 \cdot 1$, więc z rozdzielności $12n + 6 = 6 \cdot 2n + 6 \cdot 1 = 6(2n + 1)$.'
final: '(n + 5)(n + 2) - (n - 1)(n - 4) = 6(2n + 1)'
result: 'Ponieważ $n$ jest liczbą całkowitą, wyrażenie $2n + 1$ również jest liczbą całkowitą. Zatem wartość całego wyrażenia jest wielokrotnością liczby $6$, czyli dzieli się przez $6$. Co należało wykazać.'
answer: |-
  **Kryteria punktacji (2 pkt):**
  - **1 pkt** – poprawne wymnożenie obu iloczynów dwumianów i doprowadzenie wyrażenia do postaci $12n + 6$.
  - **2 pkt** – zapis w postaci $6(2n + 1)$ oraz jednoznaczny wniosek uzasadniający podzielność przez $6$ (odwołanie do tego, że $2n + 1$ jest liczbą całkowitą).
```

```reveal
title: Zadanie 14 (0–2 pkt) – Porównanie promocji w dwóch sklepach
prompt: 'Plecak sportowy w sklepie A kosztuje $240\text{ zł}$, a dla klientów z kartą rabatową przysługuje zniżka $15\%$. Ten sam plecak w sklepie B kosztuje $250\text{ zł}$, ale sklep najpierw obniżył jego cenę o $10\%$, a później dodatkowo obniżył nową cenę jeszcze o $10\%$. W którym sklepie zakup plecaka jest tańszy i o ile złotych?'
hint: 'W sklepie B dwie kolejne obniżki po $10\%$ to NIE jest jedna obniżka o $20\%$! Policz je krok po kroku.'
intro: '**Rozwiązanie wzorcowe.**'
idea: 'Obniżka o $p\%$ zostawia $(100 - p)\%$ ceny: po zniżce $15\%$ płacimy $85\%$, czyli mnożymy przez $0{,}85$, a po obniżce $10\%$ – przez $0{,}9$. Dwie obniżki po $10\%$ to nie $20\%$: druga liczy się od ceny już obniżonej, czyli od mniejszej kwoty.'
parts:
  - label: 'a) sklep A – zniżka $15\%$'
    steps:
      - eq: '240\text{ zł} \cdot 0{,}85'
        op: 'Liczymy zniżkę: $15\%$ z $240\text{ zł}$ to $36\text{ zł}$'
        why: '$85\%$ ceny to cała cena bez $15\%$. Procenty łatwo składać z kawałków: $10\%$ z $240\text{ zł}$ to $24\text{ zł}$, a $5\%$ – połowa tego, $12\text{ zł}$. Razem $24 + 12 = 36$.'
    final: '240\text{ zł} - 36\text{ zł} = 204\text{ zł}'
  - label: 'b) sklep B – dwie obniżki po $10\%$'
    steps:
      - eq: '250\text{ zł} \cdot 0{,}9 = 225\text{ zł}'
        op: 'Drugą obniżkę liczymy od $225\text{ zł}$'
        why: 'Po pierwszej obniżce plecak kosztuje już $225\text{ zł}$ – i ta nowa cena jest teraz całością ($100\%$), od której sklep odejmuje kolejne $10\%$.'
      - eq: '225\text{ zł} \cdot 0{,}9'
        op: 'Odejmujemy $10\%$ z $225\text{ zł}$, czyli $22{,}50\text{ zł}$'
        why: '$10\%$ to jedna dziesiąta – przecinek przesuwa się o jedno miejsce w lewo: $225 : 10 = 22{,}5$.'
    final: '225\text{ zł} - 22{,}50\text{ zł} = 202{,}50\text{ zł}'
  - label: 'c) porównanie cen'
    idea: 'Taniej jest tam, gdzie cena końcowa jest mniejsza: $202{,}50\text{ zł} < 204\text{ zł}$, czyli w sklepie B. Różnica cen mówi, o ile taniej.'
    final: '204\text{ zł} - 202{,}50\text{ zł} = 1{,}50\text{ zł}'
result: 'Zakup plecaka jest tańszy w **sklepie B** o **$1{,}50\text{ zł}$**.'
answer: |-
  **Kryteria punktacji (2 pkt):**
  - **1 pkt** – poprawne obliczenie ceny końcowej plecaka w sklepie A ($204\text{ zł}$) ORAZ po pierwszej obniżce w sklepie B ($225\text{ zł}$), albo bezbłędne obliczenie ceny końcowej w sklepie B ($202{,}50\text{ zł}$).
  - **2 pkt** – poprawne obliczenie obu cen końcowych, obliczenie różnicy i pełna odpowiedź (sklep B, taniej o $1{,}50\text{ zł}$).
```

```reveal
title: Zadanie 15 (0–3 pkt) – Zadanie tekstowe z równaniem
prompt: 'Zuzia, Filip i Kacper brali udział w szkolnym konkursie przyrodniczym i zdobyli razem $168$ punktów. Filip zdobył o $12$ punktów więcej niż Zuzia, a Kacper zdobył tyle punktów, ile wynosi $\frac{3}{4}$ łącznej liczby punktów Zuzi i Filipa. Ile punktów zdobyła każda z tych osób?'
hint: 'Oznacz liczbę punktów Zuzi przez $x$. Zapisz punkty Filipa, ich sumę oraz $\frac{3}{4}$ tej sumy dla Kacpra.'
intro: '**Rozwiązanie wzorcowe.**'
idea: 'Oznaczamy przez $x$ liczbę punktów Zuzi i wyrażamy przez $x$ punkty pozostałych osób: Filip ma $x + 12$, Zuzia i Filip razem $x + (x + 12) = 2x + 12$, a Kacper $\frac{3}{4}(2x + 12)$. Wszyscy razem mają $168$ punktów – stąd równanie.'
parts:
  - label: 'a) równanie i punkty Zuzi'
    task: '(2x + 12) + \frac{3}{4}(2x + 12) = 168'
    steps:
      - eq: '(2x + 12) + \frac{3}{4}(2x + 12) = 168'
        op: 'Mnożymy obie strony przez $4$'
        why: 'Jak na wadze: pomnożenie obu stron przez tę samą liczbę zachowuje równość. Przez $4$ mnożymy każdy składnik lewej strony (rozdzielność), a $4 \cdot \frac{3}{4} = 3$ – ułamek znika.'
      - eq: '4(2x + 12) + 3(2x + 12) = 672'
        op: 'Łączymy jednakowe nawiasy: $4 + 3 = 7$'
        why: 'Cztery „paczki” $(2x + 12)$ i trzy takie same „paczki” to razem siedem paczek – tak jak $4a + 3a = 7a$.'
      - eq: '7(2x + 12) = 672'
        op: 'Dzielimy obie strony przez $7$'
        why: 'Siedem jednakowych paczek to $672$, więc jedna paczka to siedem razy mniej: $672 : 7 = 96$.'
      - eq: '2x + 12 = 96'
        op: 'Odejmujemy $12$ od obu stron'
        why: 'Zabieramy z obu szalek po $12$ – równowaga zostaje, a po lewej zostaje samo $2x$.'
      - eq: '2x = 84'
        op: 'Dzielimy obie strony przez $2$'
    final: 'x = 42'
  - label: 'b) punkty Filipa'
    idea: 'Filip zdobył o $12$ punktów więcej niż Zuzia.'
    final: '42 + 12 = 54'
  - label: 'c) punkty Kacpra'
    steps:
      - text: 'Zuzia i Filip mają razem:'
        eq: '42 + 54 = 96'
        op: 'Bierzemy $\frac{3}{4}$ tej liczby'
        why: '$\frac{3}{4}$ liczby to trzy z czterech równych części: $96 : 4 = 24$, a $3 \cdot 24 = 72$.'
    final: '\frac{3}{4} \cdot 96 = 72'
result: 'Zuzia zdobyła **$42$ punkty**, Filip **$54$ punkty**, a Kacper **$72$ punkty**. Sprawdzenie: $42 + 54 + 72 = 168$ – suma zgadza się z treścią zadania.'
answer: |-
  **Kryteria punktacji (3 pkt):**
  - **1 pkt** – poprawne wyrażenie liczby punktów wszystkich trzech osób za pomocą jednej zmiennej i zapisanie poprawnego równania.
  - **2 pkt** – poprawne rozwiązanie równania ($x = 42$).
  - **3 pkt** – obliczenie liczby punktów wszystkich trzech osób i sformułowanie pełnej odpowiedzi.
```

```reveal
title: Zadanie 16 (0–3 pkt) – Trapez równoramienny i podwójny Pitagoras
prompt: 'W trapezie równoramiennym $ABCD$ dłuższa podstawa $AB$ ma długość $14\text{ cm}$, krótsza podstawa $CD$ ma długość $4\text{ cm}$, a każde ramię ma długość $13\text{ cm}$. Oblicz pole tego trapezu oraz długość jego przekątnej $AC$.'
hint: 'Opuść dwie wysokości z wierzchołków $C$ i $D$ na dłuższą podstawę $AB$. Powstaną dwa przystające trójkąty prostokątne po bokach oraz prostokąt w środku.'
intro: '**Rozwiązanie wzorcowe:** opuszczamy wysokości $DE$ i $CF$ na dłuższą podstawę $AB$.'
idea: 'Wysokości dzielą trapez na prostokąt $EFCD$ w środku i dwa jednakowe trójkąty prostokątne po bokach. W tych trójkątach – i w trójkącie z przekątną – brakujący bok daje twierdzenie Pitagorasa: kwadrat przeciwprostokątnej to suma kwadratów przyprostokątnych.'
parts:
  - label: 'a) wysokość i pole trapezu'
    task: 'P = \frac{(a + b) \cdot h}{2}'
    steps:
      - text: 'Odcinek $EF$ ma tyle, co $CD$ ($4\text{ cm}$ – boki prostokąta), a trapez jest równoramienny, więc reszta podstawy $AB$ dzieli się po równo na dwa skrajne odcinki:'
        eq: '\lvert AE \rvert = \lvert FB \rvert = \frac{14 - 4}{2} = 5\text{ cm}'
        op: 'Zapisujemy twierdzenie Pitagorasa w trójkącie $FBC$'
        why: 'Kąt prosty jest przy $F$, bo $CF$ to wysokość. Przyprostokątne to $h = \lvert CF \rvert$ i $\lvert FB \rvert = 5\text{ cm}$, a przeciwprostokątna – ramię $\lvert BC \rvert = 13\text{ cm}$.'
      - eq: 'h^2 + 5^2 = 13^2'
        op: 'Liczymy kwadraty: $25$ i $169$'
      - eq: 'h^2 + 25 = 169'
        op: 'Odejmujemy $25$ od obu stron'
        why: 'Jak na wadze: zabieramy z obu stron to samo, a po lewej zostaje samo $h^2$.'
      - eq: 'h^2 = 169 - 25 = 144'
        op: 'Pierwiastkujemy'
        why: 'Wysokość jest dodatnia, a $12 \cdot 12 = 144$.'
      - eq: 'h = 12\text{ cm}'
        op: 'Podstawiamy podstawy i wysokość do wzoru na pole'
        why: 'Pole trapezu to połowa sumy podstaw razy wysokość – tyle, co pole prostokąta o boku równym średniej z obu podstaw.'
      - eq: 'P = \frac{(14 + 4) \cdot 12}{2}'
        op: 'Połowa sumy podstaw: $\frac{18}{2} = 9$'
      - eq: 'P = 9 \cdot 12'
    final: 'P = 108\text{ cm}^2'
  - label: 'b) przekątna $AC$'
    task: '\lvert AC \rvert^2 = \lvert AF \rvert^2 + \lvert CF \rvert^2'
    steps:
      - text: 'Przekątna $AC$ jest przeciwprostokątną trójkąta prostokątnego $AFC$ (kąt prosty przy $F$). Jego dolna przyprostokątna to podstawa $AB$ bez odcinka $FB$:'
        eq: '\lvert AF \rvert = 14 - 5 = 9\text{ cm}'
        op: 'Zapisujemy twierdzenie Pitagorasa – druga przyprostokątna to $h = 12\text{ cm}$'
      - eq: '\lvert AC \rvert^2 = 9^2 + 12^2'
        op: 'Kwadraty i suma: $81 + 144$'
      - eq: '\lvert AC \rvert^2 = 81 + 144 = 225'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $15 \cdot 15 = 225$ – to trójka pitagorejska $3$, $4$, $5$ powiększona trzy razy ($9$, $12$, $15$).'
    final: '\lvert AC \rvert = 15\text{ cm}'
result: 'Pole trapezu wynosi **$108\text{ cm}^2$**, a długość przekątnej $AC$ jest równa **$15\text{ cm}$**.'
answer: |-
  **Kryteria punktacji (3 pkt):**
  - **1 pkt** – wyznaczenie odcinka $\lvert FB \rvert = 5\text{ cm}$ i obliczenie wysokości trapezu $h = 12\text{ cm}$.
  - **2 pkt** – poprawne obliczenie pola trapezu ($108\text{ cm}^2$).
  - **3 pkt** – wyznaczenie $\lvert AF \rvert = 9\text{ cm}$, zastosowanie twierdzenia Pitagorasa i obliczenie długości przekątnej $\lvert AC \rvert = 15\text{ cm}$.
```

```reveal
title: Zadanie 17 (0–3 pkt) – Ostrosłup prawidłowy czworokątny w praktyce
prompt: 'Ozdobna świeca parafinowa ma kształt ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 16\text{ cm}$ i wysokości ściany bocznej $h_b = 17\text{ cm}$. a) Oblicz pole powierzchni całkowitej tej świecy. b) Oblicz objętość świecy i sprawdź, czy do jej odlania wystarczy $1\text{ kg}$ parafiny, jeśli $1\text{ cm}^3$ parafiny waży $0{,}9\text{ g}$.'
hint: 'Do objętości potrzebna jest wysokość bryły $H$, a NIE wysokość ściany bocznej $h_b$! Wyznacz $H$ z trójkąta prostokątnego o przyprostokątnych $\frac{a}{2} = 8\text{ cm}$ oraz $H$.'
intro: '**Rozwiązanie wzorcowe:** najpierw liczymy pole powierzchni (z wysokością ściany bocznej $h_b$), a potem wyznaczamy wysokość bryły $H$ do objętości.'
idea: 'Pole liczymy z siatki: jedna kwadratowa podstawa i cztery jednakowe trójkąty o wysokości $h_b$. Objętość $V = \frac{1}{3} P_p \cdot H$ wymaga pionowej wysokości bryły $H$ – daje ją twierdzenie Pitagorasa w trójkącie wewnątrz ostrosłupa.'
parts:
  - label: 'a) pole powierzchni całkowitej'
    task: 'P_c = P_p + P_b'
    steps:
      - eq: 'P_p = 16^2 = 256\text{ cm}^2'
        op: 'Teraz cztery jednakowe ściany boczne'
        why: 'Każda ściana to trójkąt o podstawie $16\text{ cm}$ i wysokości $h_b = 17\text{ cm}$, a pole trójkąta to połowa iloczynu podstawy i wysokości.'
      - eq: 'P_b = 4 \cdot \frac{16 \cdot 17}{2}'
        op: 'Skracamy: $4 : 2 = 2$, a $2 \cdot 16 = 32$'
        why: 'Kolejność mnożenia i dzielenia w iloczynie jest dowolna, więc najpierw dzielimy $4$ przez $2$ – zostaje mniejsze mnożenie.'
      - eq: 'P_b = 32 \cdot 17 = 544\text{ cm}^2'
        op: 'Dodajemy podstawę i pole boczne'
        why: 'Ostrosłup ma tylko jedną podstawę, więc $P_c = P_p + P_b$.'
    final: 'P_c = 256 + 544 = 800\text{ cm}^2'
  - label: 'b) objętość świecy'
    task: 'V = \frac{1}{3} P_p \cdot H'
    steps:
      - text: 'W trójkącie wewnątrz ostrosłupa przyprostokątne to $H$ i $\frac{a}{2} = 8\text{ cm}$, a przeciwprostokątna – $h_b = 17\text{ cm}$, bo leży naprzeciw kąta prostego przy środku podstawy:'
        eq: 'H^2 + 8^2 = 17^2'
        op: 'Liczymy kwadraty: $64$ i $289$'
      - eq: 'H^2 + 64 = 289'
        op: 'Odejmujemy $64$ od obu stron'
        why: 'Jak na wadze: zabieramy z obu stron to samo, a po lewej zostaje samo $H^2$.'
      - eq: 'H^2 = 289 - 64 = 225'
        op: 'Pierwiastkujemy'
        why: 'Wysokość jest dodatnia, a $15 \cdot 15 = 225$. Kontrola: $H = 15 < h_b = 17$ – przyprostokątna jest krótsza od przeciwprostokątnej.'
      - eq: 'H = 15\text{ cm}'
        op: 'Wstawiamy $P_p = 256\text{ cm}^2$ i $H$ do wzoru na objętość'
        why: 'Ostrosłup mieści trzy razy mniej niż graniastosłup o tej samej podstawie i wysokości – stąd $\frac{1}{3}$.'
      - eq: 'V = \frac{1}{3} \cdot 256 \cdot 15'
        op: 'Skracamy: $15 : 3 = 5$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$ – dzielimy tę liczbę, która dzieli się przez $3$ bez reszty.'
      - eq: 'V = 256 \cdot 5'
    final: 'V = 1280\text{ cm}^3'
  - label: 'b) czy wystarczy $1\text{ kg}$ parafiny?'
    idea: 'Każdy $1\text{ cm}^3$ parafiny waży $0{,}9\text{ g}$, więc $1280\text{ cm}^3$ waży $1280$ razy więcej. Masę porównujemy z zapasem $1\text{ kg}$ – w tych samych jednostkach.'
    steps:
      - eq: 'm = 1280 \cdot 0{,}9\text{ g} = 1152\text{ g}'
        op: 'Zamieniamy gramy na kilogramy'
        why: '$1\text{ kg} = 1000\text{ g}$, więc liczbę gramów dzielimy przez $1000$ – przecinek przesuwa się o trzy miejsca w lewo.'
      - eq: 'm = 1{,}152\text{ kg}'
        op: 'Porównujemy z zapasem $1\text{ kg}$'
    final: '1{,}152\text{ kg} > 1\text{ kg}'
result: 'Pole powierzchni całkowitej świecy wynosi **$800\text{ cm}^2$**, jej objętość to **$1280\text{ cm}^3$**, a **$1\text{ kg}$ parafiny nie wystarczy** do jej odlania – potrzeba $1{,}152\text{ kg}$, czyli brakuje $152\text{ g}$.'
answer: |-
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
