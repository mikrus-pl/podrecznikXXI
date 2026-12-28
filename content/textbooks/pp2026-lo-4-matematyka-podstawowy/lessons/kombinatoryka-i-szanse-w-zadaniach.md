---
title: "Zliczanie i prawdopodobieństwo w zadaniach z kostkami, kartami i losowaniem bez zwracania"
requirements: ["XI.1", "XI.2", "XII.1"]
minutes: 45
status: szkic
goals:
  - sprawnie zastosujesz tabelkę 6 × 6 oraz zdarzenie przeciwne w zadaniach z rzutem dwiema kostkami,
  - rozróżnisz losowanie ze zwracaniem i bez zwracania oraz wykażesz, dlaczego spójny wybór modelu (z kolejnością lub bez kolejności) zawsze daje ten sam wynik P(A),
  - połączysz regułę mnożenia i dodawania z prawdopodobieństwem w zadaniach z losowo tworzonymi liczbami naturalnymi,
  - policzysz szanse zdarzeń w talii 52 kart za pomocą drzewka probabilistycznego bez zwracania.
keywords: [tabelka dwóch kostek, losowanie ze zwracaniem, losowanie bez zwracania, talia kart, drzewko bez zwracania, iloczyn parzysty, spójność modelu]
---

## Zakład o iloczyn oczek – czy naprawdę jest pół na pół?

Zliczanie możliwości (**kombinatoryka**) i obliczanie szans (**prawdopodobieństwo**) działają razem wszędzie tam, gdzie trzeba ocenić ryzyko: w kontroli jakości w fabrykach, grach losowych, analizie danych oraz w zadaniach maturalnych. W tej lekcji połączysz oba narzędzia w czterech klasycznych warsztatach: z kostkami, kulami, losowymi liczbami i talią kart.

```recap
title: Zanim zaczniesz – dwie podstawy, które tu łączymy
prompt: W zadaniach z kostkami, kulami i kartami korzystamy z reguły mnożenia i dodawania, definicji klasycznej oraz skracania ułamków. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć te zasady.
tabs:
  - label: Reguła mnożenia i dodawania
    text: 'Kolejne etapy wyboru (spójnik „i”) łączymy przez mnożenie, a rozłączne przypadki (spójnik „albo”) – przez dodawanie.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
  - label: Prawdopodobieństwo klasyczne i dopełnienie
    text: 'Gdy wszystkie wyniki w przestrzeni $\Omega$ są jednakowo prawdopodobne, liczymy $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$. Dla zdarzenia przeciwnego $A''$ zachodzi $P(A) = 1 - P(A'')$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
  - label: Skracanie i mnożenie ułamków
    text: 'Przed pomnożeniem ułamków na gałęziach drzewka warto skrócić liczniki z mianownikami, aby pracować na małych liczbach.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
```

Sprawdź swoją intuicję na prostej grze. Rzucacie dwiema uczciwymi sześciennymi kostkami i **mnożycie** dwie wyrzucone liczby oczek. Ktoś proponuje zakład: „Jeżeli iloczyn będzie **parzysty**, wygrywasz Ty. Jeśli **nieparzysty**, wygrywam ja. Uczciwy zakład – pół na pół, zgoda?”.

Brzmi sprawiedliwie? Zanim podasz rękę, sprawdź liczby! Okazuje się, że iloczyn parzysty wypada aż w **$75\%$ rzutów**, a nieparzysty zaledwie w **$25\%$**! Kto obstawia parzysty iloczyn, wygrywa średnio trzy razy częściej!

Dlaczego tak się dzieje? Kiedy mnożysz dwie liczby całkowite $a \cdot b$, wynik jest parzysty, gdy parzysta jest pierwsza liczba, druga liczba **albo** obie naraz. Natomiast wynik jest **nieparzysty wyłącznie wtedy, gdy OBA czynniki są nieparzyste**! Na każdej kostce są tylko $3$ wyniki nieparzyste ($1, 3, 5$), więc sprawdźmy to na liczbach:

```derivation
title: 'Sprawdźmy zakład na liczbach: szansa na iloczyn parzysty'
task: 'P(\text{iloczyn parzysty})'
idea: 'Iloczyn jest nieparzysty tylko wtedy, gdy oba czynniki są nieparzyste – to jeden prosty przypadek. Liczymy więc zdarzenie przeciwne $A''$ (iloczyn nieparzysty) i odejmujemy jego prawdopodobieństwo od $1$.'
steps:
  - text: 'Każdy z $6$ wyników pierwszej kostki łączy się z każdym z $6$ wyników drugiej (reguła mnożenia):'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Zdarzenie przeciwne $A''$: obie liczby oczek nieparzyste'
    why: 'Zamiast zliczać $27$ par o iloczynie parzystym, szybciej policzyć pary o iloczynie nieparzystym – na każdej kostce musi wtedy wypaść $1$, $3$ albo $5$.'
  - eq: '\lvert A'' \rvert = 3 \cdot 3 = 9'
    op: 'Prawdopodobieństwo klasyczne $P(A'') = \frac{\lvert A'' \rvert}{\lvert \Omega \rvert}$'
    why: 'Kostki są uczciwe, więc wszystkie $36$ par są jednakowo prawdopodobne – szansa to udział par sprzyjających wśród wszystkich.'
  - eq: 'P(A'') = \frac{9}{36} = \frac{1}{4}'
    op: 'Odejmujemy $P(A'')$ od $1$'
    why: 'Iloczyn jest albo parzysty, albo nieparzysty – nigdy oba naraz i zawsze jedno z dwojga. Dlatego prawdopodobieństwa obu zdarzeń sumują się do $1$.'
final: 'P(\text{iloczyn parzysty}) = 1 - \frac{1}{4} = \frac{3}{4} = 75\%'
result: 'Iloczyn parzysty wypada z prawdopodobieństwem $\frac{3}{4} = 75\%$, czyli trzy razy częściej niż nieparzysty!'
```

W tej lekcji połączysz kombinatorykę z rachunkiem prawdopodobieństwa w czterech najważniejszych typach zadań: z kostkami, kulami, losowymi liczbami oraz talią kart.

## Warsztat 1: Tabelka 6 × 6 – niezawodna mapa dla dwóch kostek

Gdy rzucasz kostką dwa razy (albo dwiema rozróżnialnymi kostkami naraz), **przestrzeń zdarzeń elementarnych** $\Omega$ tworzy zbiór $\lvert \Omega \rvert = 6 \cdot 6 = 36$ równoprawnych **par uporządkowanych** $(a, b)$. Pierwsza liczba $a$ oznacza wynik z pierwszej kostki, a $b$ – z drugiej, dlatego para $(2, 5)$ i para $(5, 2)$ to dwa różne wyniki.

Wszystkie $36$ par wygodnie zapisać w **tabelce $6 \times 6$**, gdzie wiersz wyznacza pierwszą kostkę, a kolumna drugą. Zobacz, jak działa to na żywo:

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Tabelka 6 × 6 w akcji
caption: 'Każde pole to jedna z $36$ równie prawdopodobnych par $(a, b)$: wiersz – pierwsza kostka, kolumna – druga. Wybierz zdarzenie, włącz dopełnienie albo wykonaj serię rzutów przyciskami w scenie.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-kostki }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    value: iloczyn-parzysty
    options:
      - { value: iloczyn-parzysty, label: iloczyn parzysty }
      - { value: suma-wieksza-9, label: suma większa od 9 }
      - { value: pierwsza-wieksza, label: a > b }
  - { id: dopelnienie, label: Pokaż zdarzenie przeciwne, type: toggle, value: false }
steps:
  - title: Zakład o iloczyn
    text: 'Pola w kolorze akcentu to pary z iloczynem parzystym. Jest ich aż $27$ z $36$ – zakład „pół na pół” wcale nie jest uczciwy.'
    state: { zdarzenie: iloczyn-parzysty, dopelnienie: false, proby: 0 }
  - title: Szybciej przez dopełnienie
    text: 'Fioletowe pola to $A''$: iloczyn nieparzysty, czyli obie liczby nieparzyste – $3 \cdot 3 = 9$ par. Stąd $P(A) = 1 - \frac{9}{36} = \frac{3}{4}$.'
    state: { zdarzenie: iloczyn-parzysty, dopelnienie: true, proby: 0 }
  - title: Suma większa od 9
    text: 'Duże sumy leżą w prawym dolnym rogu, na przekątnych: $3 + 2 + 1 = 6$ par, więc $P = \frac{6}{36} = \frac{1}{6}$.'
    state: { zdarzenie: suma-wieksza-9, dopelnienie: false, proby: 0 }
  - title: Pierwsza kostka wygrywa
    text: 'Pod przekątną remisów leży $\frac{36 - 6}{2} = 15$ par z $a > b$. Symetria tabelki zastępuje liczenie pól: $P = \frac{15}{36} = \frac{5}{12}$.'
    state: { zdarzenie: pierwsza-wieksza, dopelnienie: false, proby: 0 }
  - title: Twoja kolej
    text: 'Wróć do iloczynu parzystego i wykonaj serię $1000$ rzutów. Czy częstość zbliża się do $0{,}75$?'
    state: { zdarzenie: iloczyn-parzysty, dopelnienie: false, proby: 0 }
parts:
  - id: wyniki
    name: Tabelka 6 × 6
    text: 'Wszystkie $36$ par $(a, b)$. W polach – iloczyny albo sumy oczek.'
  - id: zdarzenie
    name: Zdarzenie A
    text: 'Opis zdarzenia i liczba wszystkich par.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Liczba pól sprzyjających przez $36$, skrócona.'
  - id: losowanie
    name: Przyciski losowania
    text: 'Pojedynczy rzut albo serie $10$, $100$, $1000$ rzutów.'
  - id: wykres
    name: Częstość
    text: 'Częstość zdarzenia po kolejnych próbach i przerywana linia $P(A)$.'
```

Spójrz na tabelkę par $(a, b)$ oraz ich sum $a + b$:

```text
  a \ b |   1      2      3      4      5      6
  ------+------------------------------------------
    1   | (1,1)  (1,2)  (1,3)  (1,4)  (1,5)  (1,6)
    2   | (2,1)  (2,2)  (2,3)  (2,4)  (2,5)  (2,6)
    3   | (3,1)  (3,2)  (3,3)  (3,4)  (3,5)  (3,6)
    4   | (4,1)  (4,2)  (4,3)  (4,4)  (4,5)  (4,6)
    5   | (5,1)  (5,2)  (5,3)  (5,4)  (5,5)  (5,6)
    6   | (6,1)  (6,2)  (6,3)  (6,4)  (6,5)  (6,6)
```

Zobacz, jak błyskawicznie odczytasz z tej siatki trzy popularne zadania:

1. **Suma oczek jest większa od $9$ (czyli wynosi $10, 11$ albo $12$):**
   Patrzysz w prawy dolny róg tabelki (tam leżą największe sumy – po przekątnych!):
   - suma $10$: $(4, 6), (5, 5), (6, 4)$ – $3$ pary,
   - suma $11$: $(5, 6), (6, 5)$ – $2$ pary,
   - suma $12$: $(6, 6)$ – $1$ para.
   Razem $3 + 2 + 1 = 6$ par, więc $P(\text{suma} > 9) = \frac{6}{36}$, czyli po skróceniu $\frac{1}{6}$.
2. **W pierwszym rzucie wypadło więcej oczek niż w drugim ($a > b$):**
   Zamiast liczyć pola ręcznie, wykorzystaj symetrię tabelki! Na głównej przekątnej leży $6$ remisów ($a = b$). Zostaje $36 - 6 = 30$ pól, które dzielą się idealnie na pół na dolny trójkąt ($a > b$) i górny trójkąt ($a < b$). Stąd $\lvert A \rvert = 15$, czyli $P(a > b) = \frac{15}{36}$, co po skróceniu daje $\frac{5}{12}$.
3. **Iloczyn oczek jest parzysty:**
   Zamiast zaznaczać $27$ kratek, liczysz zdarzenie przeciwne $A'$ („obie liczby są nieparzyste”): $3 \cdot 3 = 9$ par, więc $P(A) = 1 - \frac{9}{36}$, czyli po skróceniu $\frac{3}{4}$.

## Warsztat 2: Ze zwracaniem czy bez zwracania? I czy kolejność ma znaczenie?

To jedno z najważniejszych pytań w rachunku prawdopodobieństwa. Najpierw rozróżnij dwa tryby losowania:

- **Losowanie ze zwracaniem:** po wyjęciu pierwszej kuli zapisujesz wynik i **wrzucasz ją z powrotem** do pudełka, więc w drugim kroku pula jest taka sama i ta sama kula może wypaść ponownie.
- **Losowanie bez zwracania:** wyjęta kula zostaje na stole, więc w drugim kroku pula maleje o $1$ i tej samej kuli nie wylosujesz drugi raz.

Sprawdź tę różnicę na pudełku z **$5$ ponumerowanymi kulami**: **$3$ białymi** (numery $1, 2, 3$) oraz **$2$ czarnymi** (numery $4, 5$). Szukamy prawdopodobieństwa zdarzenia $A$: **wylosowano dwie kule białe**.

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Pięć kul – ze zwracaniem i bez
caption: 'Tabelka wszystkich par: wiersz – pierwsza kula, kolumna – druga (B – biała, Cz – czarna). Bez zwracania pola na przekątnej są przekreślone, bo tej samej kuli nie wylosujesz dwa razy.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-kule, czerwone: 0, zielone: 0, niebieskie: 0, biale: 3, czarne: 2 }
controls:
  - { id: zwracanie, label: Ze zwracaniem, type: toggle, value: true }
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    value: dwie-biale
    options:
      - { value: dwie-biale, label: dwie białe }
      - { value: rozne-kolory, label: różne kolory }
steps:
  - title: Ze zwracaniem – 25 par
    text: 'Każda z $5$ kul może być pierwsza i każda druga: $5 \cdot 5 = 25$ par. Dwie białe: $3 \cdot 3 = 9$ pól, więc $P = \frac{9}{25}$.'
    state: { zwracanie: true, zdarzenie: dwie-biale, proby: 0 }
  - title: Bez zwracania – 20 par
    text: 'Przekątna znika: $5 \cdot 4 = 20$ par uporządkowanych. Dwie białe: $3 \cdot 2 = 6$ pól, więc $P = \frac{6}{20} = \frac{3}{10}$.'
    state: { zwracanie: false, zdarzenie: dwie-biale, proby: 0 }
  - title: Bez kolejności to samo
    text: 'Para $(B_1, B_2)$ i $(B_2, B_1)$ to ten sam zestaw kul. Liczysz połowę pól i w liczniku, i w mianowniku: $\frac{3}{10}$ – dwójki się skracają.'
    state: { zwracanie: false, zdarzenie: dwie-biale, proby: 0 }
  - title: Różne kolory
    text: 'Biała, potem czarna albo czarna, potem biała: $6 + 6 = 12$ pól z $20$, czyli $P = \frac{3}{5}$.'
    state: { zwracanie: false, zdarzenie: rozne-kolory, proby: 0 }
  - title: Twoja kolej
    text: 'Włącz zwracanie przy „różnych kolorach”. Ile pól sprzyja teraz i na ile wszystkich?'
    state: { zwracanie: false, zdarzenie: rozne-kolory, proby: 0 }
parts:
  - id: wyniki
    name: Tabelka par kul
    text: 'Każde pole to uporządkowana para (pierwsza kula, druga kula).'
  - id: zdarzenie
    name: Zdarzenie A
    text: 'Opis zdarzenia i liczba wszystkich par.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Pola sprzyjające przez wszystkie możliwe pola.'
  - id: losowanie
    name: Losowanie
    text: 'Seria losowań – częstość zbliża się do prawdopodobieństwa.'
```

### Wariant 1: Losowanie ZE ZWRACANIEM

Wyciągasz jedną kulę, zapisujesz jej numer, **wrzucasz ją z powrotem** i wyciągasz drugą kulę. Ta sama kula może zostać wylosowana dwukrotnie (np. $(2, 2)$).

- Wszystkie możliwe pary: $\lvert \Omega \rvert = 5 \cdot 5 = 25$.
- Pary z dwiema białymi kulami: $\lvert A \rvert = 3 \cdot 3 = 9$.
- Prawdopodobieństwo: $P(A) = \frac{9}{25}$ (czyli $0{,}36$).

### Wariant 2: Losowanie BEZ ZWRACANIA (albo obu kul naraz)

Wyciągasz dwie kule bez oddawania pierwszej z powrotem (co matematycznie odpowiada złapaniu dwóch kul naraz jedną ręką – bo w chwili złapania i tak da się je rozróżnić albo ustawić np. według numerów, więc szansa na każdy zestaw dwóch kul jest dokładnie taka sama). Ta sama kula nie może trafić się dwa razy! I tu pojawia się kluczowy dylemat: **czy trzeba uwzględniać kolejność wyciągania, czy dzielić przez $2$?**

Policzmy to samo zadanie **na oba sposoby** i porównajmy wyniki:

| Podejście | Liczba wszystkich wyników $\lvert \Omega \rvert$ | Liczba wyników „obie białe” $\lvert A \rvert$ | Prawdopodobieństwo $P(A)$ |
|---|---|---|---|
| **Model I (z kolejnością):** pierwsza kula, potem druga | $5 \cdot 4 = 20$ par uporządkowanych | $3 \cdot 2 = 6$ par uporządkowanych | $\frac{6}{20} = \frac{3}{10}$ ($0{,}3$) |
| **Model II (bez kolejności):** nieuporządkowana para kul | $\frac{5 \cdot 4}{2} = 10$ par (każdą parę dzielimy przez $2$) | $\frac{3 \cdot 2}{2} = 3$ pary ($\{1, 2\}, \{1, 3\}, \{2, 3\}$) | $\frac{3}{10}$ ($0{,}3$) |

**Głębokie „dlaczego?”: skąd identyczny wynik?**
W Modelu II każda para $\{x, y\}$ występuje raz zamiast dwa razy (jako $(x, y)$ oraz $(y, x)$), więc dzielimy przez $2$ **zarówno licznik, jak i mianownik**:

```derivation
title: 'Dlaczego model z kolejnością i bez kolejności dają ten sam wynik?'
task: 'P(A) = \frac{\frac{3 \cdot 2}{2}}{\frac{5 \cdot 4}{2}}'
idea: 'W modelu bez kolejności każda para $\{x, y\}$ jest liczona raz zamiast dwa razy, więc i licznik, i mianownik są dokładnie dwa razy mniejsze niż w modelu z kolejnością. A ułamek, którego licznik i mianownik podzielono przez tę samą liczbę, ma tę samą wartość.'
steps:
  - eq: 'P(A) = \frac{\frac{3 \cdot 2}{2}}{\frac{5 \cdot 4}{2}}'
    op: 'Mnożymy licznik i mianownik dużego ułamka przez $2$'
    why: 'Rozszerzanie ułamka nie zmienia jego wartości. Po pomnożeniu przez $2$ znikają oba „dzielenia przez $2$” – zostaje dokładnie wzór z modelu z kolejnością.'
  - eq: 'P(A) = \frac{3 \cdot 2}{5 \cdot 4}'
    op: 'Skracamy $2$ z $4$'
final: 'P(A) = \frac{3}{10}'
result: 'Spójny wybór modelu zawsze prowadzi do tego samego wyniku $P(A) = \frac{3}{10}$.'
```

Sprawdź dla pewności drugie zdarzenie z tego samego pudełka – **kule różnych kolorów**:

- **W Modelu I (z kolejnością):** najpierw biała, potem czarna ($3 \cdot 2 = 6$) **albo** najpierw czarna, potem biała ($2 \cdot 3 = 6$). Razem daje to $12$ par na $20$, czyli $P(\text{różne kolory}) = \frac{12}{20} = \frac{3}{5}$.
- **W Modelu II (bez kolejności):** wybieramy $1$ z $3$ białych **i** $1$ z $2$ czarnych, czyli $3 \cdot 2 = 6$ par (para $\{\text{biała}, \text{czarna}\}$ nie ma kolejności). Na $10$ wszystkich par daje to $P(\text{różne kolory}) = \frac{6}{10} = \frac{3}{5}$.

```callout
kind: zapamietaj
title: Żelazna zasada spójności modelu
text: 'W zadaniu z dwukrotnym losowaniem bez zwracania wolno wybrać **albo** model z kolejnością ($\lvert \Omega \rvert = n(n - 1)$), **albo** model bez kolejności ($\lvert \Omega \rvert = \frac{n(n - 1)}{2}$) – oba dają **dokładnie to samo** $P(A)$! Jedyny warunek: **zachowaj konsekwencję** w liczniku i w mianowniku. Najgroźniejszy błąd polega na tym, żeby w $\lvert \Omega \rvert$ pominąć kolejność, a w $\lvert A \rvert$ kolejność uwzględnić (wtedy wynik wychodzi dokładnie dwa razy za duży!).'
```

## Warsztat 3: Losowa liczba wielocyfrowa i badanie podzielności

Zadania tego typu łączą wprost metodę pudełek z definicją klasyczną Laplace'a.

### Przykład 1: Losowa liczba 3-cyfrowa o różnych cyfrach podzielna przez 5

**Treść:** Ze zbioru wszystkich liczb **3-cyfrowych o różnych cyfrach** losujemy jedną liczbę. Jakie jest prawdopodobieństwo, że wylosowana liczba jest podzielna przez $5$?

```derivation
title: 'Przykład 1: Od pudełek do prawdopodobieństwa'
idea: 'Prawdopodobieństwo klasyczne: $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ – liczba wyników sprzyjających przez liczbę wszystkich, bo każda liczba ma tę samą szansę. Obie liczby wyznaczamy metodą pudełek: w każde pudełko (cyfrę) wpisujemy liczbę wyborów i mnożymy, bo każdy wybór jednej cyfry łączy się z każdym wyborem pozostałych. Liczba dzieli się przez $5$, gdy kończy się na $0$ albo na $5$ – te dwa przypadki liczymy osobno, bo zero nie może stać na początku.'
parts:
  - label: 'Wszystkie wyniki $\Omega$'
    idea: 'Pierwsze pudełko bez zera ($9$ cyfr), drugie – z zerem, ale bez cyfry już użytej ($9$), trzecie – bez dwóch użytych ($8$).'
    final: '\lvert \Omega \rvert = 9 \cdot 9 \cdot 8 = 648'
  - label: 'Przypadek I: ostatnia cyfra to $0$'
    idea: 'Najpierw pudełko z ograniczeniem: na końcu $0$ ($1$ wybór). Zero jest już zajęte, więc na początek zostaje $9$ cyfr, a na środek – $8$.'
    final: '\lvert A_1 \rvert = 9 \cdot 8 \cdot 1 = 72'
  - label: 'Przypadek II: ostatnia cyfra to $5$'
    idea: 'Na końcu $5$ ($1$ wybór). Na początku nie może stać ani $0$, ani $5$ – zostaje $8$ cyfr. Na środek wraca $0$, odpadają tylko cyfra z początku i $5$ – też $8$ wyborów.'
    final: '\lvert A_2 \rvert = 8 \cdot 8 \cdot 1 = 64'
  - label: 'Prawdopodobieństwo'
    task: 'P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}'
    steps:
      - text: 'Liczba nie kończy się naraz na $0$ i na $5$ – przypadki się wykluczają, więc je dodajemy (reguła dodawania):'
        eq: '\lvert A \rvert = 72 + 64 = 136'
        op: 'Dzielimy przez $\lvert \Omega \rvert = 648$'
      - eq: 'P(A) = \frac{136}{648}'
        op: 'Skracamy przez $8$'
        why: '$136 = 8 \cdot 17$ oraz $648 = 8 \cdot 81$. Dalej już się nie da: $17$ jest liczbą pierwszą, a $81 = 3^4$ nie dzieli się przez $17$.'
    final: 'P(A) = \frac{17}{81} \approx 0{,}210'
result: 'Szukane prawdopodobieństwo wynosi $P(A) = \frac{17}{81}$ (około $21\%$). Szybka kontrola intuicji: wśród wszystkich liczb naturalnych co piąta ($20\%$) dzieli się przez $5$. Wynik ok. $21\%$ jest minimalnie wyższy dlatego, że końcówka $0$ uwalnia w pierwszym pudełku $9$ zamiast $8$ cyfr.'
```

## Warsztat 4: Talia 52 kart i drzewko bez zwracania

Zanim rozwiążesz zadanie z kartami, upewnij się, że pamiętasz budowę klasycznej **talii $52$ kart**:

- Są **4 kolory**: kier (czerwony), karo (czerwony), pik (czarny) i trefl (czarny).
- W każdym kolorze znajduje się dokładnie **$13$ kart**: blotki od $2$ do $10$ oraz walet, dama, król i as.
- Oznacza to, że w całej talii jest m.in. **$26$ kart czerwonych**, **$26$ kart czarnych**, **$4$ asy**, **$4$ króle** oraz **$12$ figur** (4 walety, 4 damy, 4 króle; asy liczymy osobno).

### Przykład 2: Dwa asy z talii bez zwracania

**Treść:** Z pełnej talii $52$ kart losujemy kolejno **dwie karty bez zwracania**. Oblicz prawdopodobieństwo, że:
a) obie wylosowane karty będą asami,
b) wśród dwóch wylosowanych kart będzie **dokładnie jeden** as.

**Rozwiązanie z drzewkiem bez zwracania:** W drugim kroku w talii zostaje już tylko **$51$ kart**, a liczba pozostałych asów zależy od tego, co wypadło w pierwszym losowaniu!

```text
                       Start (52 karty: 4 asy, 48 innych)
                       /                                \
              4/52    /                                  \   48/52
                     /                                    \
                   As                                     Inna
             (51: 3A, 48I)                           (51: 4A, 47I)
              /         \                             /         \
       3/51  /           \ 48/51               4/51  /           \ 47/51
            As          Inna                        As          Inna

   P(A,A) = 4/52 * 3/51       P(A,I) = 4/52 * 48/51    P(I,A) = 48/52 * 4/51    P(I,I) = 48/52 * 47/51
```

```derivation
title: 'Przykład 2: Drzewko bez zwracania (ze skracaniem przed mnożeniem)'
idea: 'Na drzewku mnożymy prawdopodobieństwa wzdłuż gałęzi – w drugim losowaniu jest już tylko $51$ kart. Prawdopodobieństwa różnych gałęzi prowadzących do tego samego wyniku dodajemy. Ułamki skracamy przed mnożeniem, żeby liczby zostały małe.'
parts:
  - label: 'a) Dwa asy'
    task: 'P(\text{dwa asy}) = \frac{4}{52} \cdot \frac{3}{51}'
    idea: 'Gałąź As → As: najpierw $4$ asy wśród $52$ kart, potem $3$ pozostałe asy wśród $51$ kart.'
    steps:
      - eq: 'P(\text{dwa asy}) = \frac{4}{52} \cdot \frac{3}{51}'
        op: 'Skracamy: $\frac{4}{52} = \frac{1}{13}$ oraz $\frac{3}{51} = \frac{1}{17}$'
        why: 'Zamiast mnożyć $52 \cdot 51 = 2\,652$, mnożymy tylko $13 \cdot 17 = 221$. Wynik jest ten sam, bo przy mnożeniu ułamków kolejność skracania i mnożenia nie ma znaczenia.'
      - eq: 'P(\text{dwa asy}) = \frac{1}{13} \cdot \frac{1}{17}'
    final: 'P(\text{dwa asy}) = \frac{1}{221}'
  - label: 'b) Dokładnie jeden as'
    task: 'P(\text{dokładnie 1 as}) = \frac{4}{52} \cdot \frac{48}{51} + \frac{48}{52} \cdot \frac{4}{51}'
    idea: 'Dokładnie jeden as wypada na ścieżce $\text{As} \to \text{Inna}$ albo $\text{Inna} \to \text{As}$. Te gałęzie się wykluczają, więc ich prawdopodobieństwa dodajemy.'
    steps:
      - eq: 'P(\text{dokładnie 1 as}) = \frac{4}{52} \cdot \frac{48}{51} + \frac{48}{52} \cdot \frac{4}{51}'
        op: 'Oba składniki są równe'
        why: 'W obu licznikach jest $4 \cdot 48$, a w mianownikach $52 \cdot 51$ – zmienia się tylko kolejność czynników, a mnożenie jest przemienne.'
      - eq: 'P(\text{dokładnie 1 as}) = 2 \cdot \frac{4}{52} \cdot \frac{48}{51}'
        op: 'Skracamy: $\frac{4}{52} = \frac{1}{13}$ oraz $\frac{48}{51} = \frac{16}{17}$ (przez $3$)'
      - eq: 'P(\text{dokładnie 1 as}) = 2 \cdot \frac{1}{13} \cdot \frac{16}{17}'
    final: 'P(\text{dokładnie 1 as}) = \frac{32}{221}'
  - label: 'Test kontrolny: gałąź „zero asów”'
    task: 'P(\text{zero asów}) = \frac{48}{52} \cdot \frac{47}{51}'
    idea: 'Możliwe są tylko trzy wyniki: $2$ asy, $1$ as albo $0$ asów. Ich prawdopodobieństwa muszą dać razem dokładnie $1$ – to sprawdzian rachunków.'
    steps:
      - eq: 'P(\text{zero asów}) = \frac{48}{52} \cdot \frac{47}{51}'
        op: 'Skracamy $\frac{48}{52} = \frac{12}{13}$, a potem $12$ z $51$ przez $3$'
        why: '$12 = 3 \cdot 4$ i $51 = 3 \cdot 17$, więc trójka się skraca – zostaje wspólny mianownik $13 \cdot 17 = 221$.'
      - eq: 'P(\text{zero asów}) = \frac{4 \cdot 47}{13 \cdot 17} = \frac{188}{221}'
        op: 'Dodajemy szanse wszystkich trzech wyników'
    final: '\frac{1}{221} + \frac{32}{221} + \frac{188}{221} = \frac{221}{221} = 1'
result: 'a) $P(\text{dwa asy}) = \frac{1}{221}$; b) $P(\text{dokładnie 1 as}) = \frac{32}{221}$.'
```

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1: Dwie kostki i iloczyn podzielny przez 5'
prompt: 'Rzucamy dwiema symetrycznymi sześciennymi kostkami do gry. Oblicz prawdopodobieństwo, że **iloczyn** wyrzuconych liczb oczek jest podzielny przez $5$.'
hint: 'Liczba $5$ jest liczbą pierwszą! Iloczyn dwóch wyników od $1$ do $6$ dzieli się przez $5$ wyłącznie wtedy, gdy na **co najmniej jednej** kostce wypadła piątka. Użyj zdarzenia przeciwnego!'
idea: '$5$ jest liczbą pierwszą, więc iloczyn dzieli się przez $5$ tylko wtedy, gdy któryś czynnik jest piątką. „Co najmniej jedna piątka” to kilka przypadków, a zdarzenie przeciwne – „żadnej piątki” – jest jednym prostym przypadkiem.'
steps:
  - text: 'Każdy z $6$ wyników pierwszej kostki łączy się z każdym z $6$ wyników drugiej:'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Zdarzenie przeciwne $A''$: iloczyn nie dzieli się przez $5$'
    why: 'Iloczyn nie dzieli się przez $5$ dokładnie wtedy, gdy na żadnej kostce nie wypadła piątka – łatwiej policzyć ten jeden przypadek.'
  - text: 'Na każdej kostce zostaje po $5$ dozwolonych wyników ($1, 2, 3, 4, 6$):'
    eq: '\lvert A'' \rvert = 5 \cdot 5 = 25'
    op: 'Dzielimy przez $\lvert \Omega \rvert = 36$'
    why: 'Wszystkie $36$ par są jednakowo prawdopodobne.'
  - eq: 'P(A'') = \frac{25}{36}'
    op: 'Zdarzenie przeciwne: $P(A) = 1 - P(A'')$'
    why: 'Zdarzenia $A$ i $A''$ się wykluczają i razem obejmują wszystkie wyniki, więc ich prawdopodobieństwa sumują się do $1$.'
final: 'P(A) = 1 - \frac{25}{36} = \frac{11}{36}'
result: 'Prawdopodobieństwo, że iloczyn oczek jest podzielny przez $5$, wynosi $P(A) = \frac{11}{36}$.'
```

```reveal
title: 'Zadanie 2: Dwie kule tego samego koloru bez zwracania'
prompt: 'W urnie znajduje się $6$ kul zielonych i $4$ kule czerwone (razem $10$ kul). Losujemy jednocześnie dwie kule (bez zwracania). Oblicz prawdopodobieństwo, że **obie wylosowane kule mają ten sam kolor**.'
hint: 'Wybierz jeden spójny model (z kolejnością albo bez kolejności) i dodaj dwa rozłączne przypadki: „obie zielone” albo „obie czerwone”.'
idea: 'Wybieramy jeden model – z kolejnością – i trzymamy się go w liczniku i w mianowniku. „Ten sam kolor” to dwa wykluczające się przypadki: obie zielone albo obie czerwone. Liczymy je osobno i dodajemy.'
parts:
  - label: 'Wszystkie wyniki'
    idea: 'Pierwsza kula – $10$ możliwości, druga – już tylko $9$, bo pierwsza nie wraca do urny.'
    final: '\lvert \Omega \rvert = 10 \cdot 9 = 90'
  - label: 'Obie zielone'
    idea: 'Pierwsza zielona – $6$ możliwości, druga zielona – $5$ (jedna zielona już wyjęta).'
    final: '\lvert A_{\text{zielone}} \rvert = 6 \cdot 5 = 30'
  - label: 'Obie czerwone'
    idea: 'Pierwsza czerwona – $4$ możliwości, druga czerwona – $3$.'
    final: '\lvert A_{\text{czerwone}} \rvert = 4 \cdot 3 = 12'
  - label: 'Prawdopodobieństwo'
    task: 'P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}'
    steps:
      - text: 'Para kul nie może być naraz zielona i czerwona – przypadki się wykluczają, więc je dodajemy:'
        eq: '\lvert A \rvert = 30 + 12 = 42'
        op: 'Dzielimy przez $\lvert \Omega \rvert = 90$ i skracamy przez $6$'
    final: 'P(A) = \frac{42}{90} = \frac{7}{15}'
result: 'Prawdopodobieństwo wylosowania dwóch kul tego samego koloru wynosi $P(A) = \frac{7}{15}$. Dla porównania w modelu bez kolejności: $\lvert \Omega \rvert = \frac{10 \cdot 9}{2} = 45$, zielone $\frac{6 \cdot 5}{2} = 15$, czerwone $\frac{4 \cdot 3}{2} = 6$, co daje $P(A) = \frac{21}{45} = \frac{7}{15}$ – identyczny wynik!'
```

```reveal
title: 'Zadanie 3: Losowa liczba 3-cyfrowa ze zbioru {1, 2, 3, 4, 5}'
prompt: 'Ze zbioru cyfr $\{1, 2, 3, 4, 5\}$ tworzymy losowo liczbę **3-cyfrową o różnych cyfrach**. Oblicz prawdopodobieństwo, że otrzymana liczba będzie **parzysta**.'
hint: 'Policz $\lvert \Omega \rvert$ metodą pudełek (bez zera w zbiorze!), a następnie policz liczby parzyste, zaczynając od ostatniego pudełka.'
idea: 'Prawdopodobieństwo klasyczne $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$; obie liczby liczymy metodą pudełek. Liczba jest parzysta, gdy jej ostatnia cyfra jest parzysta – dlatego pudełko z tym warunkiem wypełniamy pierwsze.'
steps:
  - text: 'W zbiorze $\{1, 2, 3, 4, 5\}$ nie ma zera, a cyfry się nie powtarzają, więc w kolejnych pudełkach mamy $5$, $4$ oraz $3$ wybory:'
    eq: '\lvert \Omega \rvert = 5 \cdot 4 \cdot 3 = 60'
    op: 'Liczby parzyste – zaczynamy od ostatniego pudełka'
    why: 'Gdybyśmy zaczęli od pierwszej cyfry, liczba wyborów na końcu zależałaby od tego, czy wcześniej zużyliśmy $2$ albo $4$. Pudełko z warunkiem wypełnione najpierw ma zawsze tę samą liczbę wyborów.'
  - text: 'Na końcu musi stać $2$ albo $4$ ($2$ możliwości). Na pierwszym miejscu może stać dowolna z $4$ pozostałych cyfr, a na środkowym – z $3$:'
    eq: '\lvert A \rvert = 4 \cdot 3 \cdot 2 = 24'
    op: 'Dzielimy przez $\lvert \Omega \rvert = 60$ i skracamy przez $12$'
    why: 'Wszystkie $60$ liczb losujemy z jednakową szansą, więc $P(A)$ to udział liczb parzystych wśród wszystkich.'
final: 'P(A) = \frac{24}{60} = \frac{2}{5} = 0{,}4'
result: 'Prawdopodobieństwo otrzymania liczby parzystej wynosi $P(A) = \frac{2}{5}$ (czyli $0{,}4$). Piękna intuicja: spośród pięciu równoprawnych cyfr dwie są parzyste, więc szansa na cyfrę parzystą na ostatnim miejscu wynosi dokładnie $\frac{2}{5}$.'
```

## Dopasuj doświadczenie do liczby wszystkich wyników

```match
title: Połącz doświadczenie losowe z poprawnym wzorem na liczbę wyników lub prawdopodobieństwo
pairs:
  - { left: 'Rzut dwiema kostkami sześciennymi – przestrzeń $\Omega$', right: '$\lvert \Omega \rvert = 6 \cdot 6 = 36$ par uporządkowanych' }
  - { left: 'Losowanie $2$ kul z $8$ **ze zwracaniem**', right: '$\lvert \Omega \rvert = 8 \cdot 8 = 64$' }
  - { left: 'Losowanie $2$ kul z $8$ **bez zwracania** (z uwzględnieniem kolejności)', right: '$\lvert \Omega \rvert = 8 \cdot 7 = 56$' }
  - { left: 'Losowanie $2$ kul z $8$ **bez zwracania** (bez uwzględniania kolejności)', right: '$\lvert \Omega \rvert = \frac{8 \cdot 7}{2} = 28$' }
  - { left: 'Dwa asy pod rząd z talii $52$ kart bez zwracania', right: '$P = \frac{4}{52} \cdot \frac{3}{51} = \frac{1}{221}$' }
```

## Sprawdź się

```quiz
title: Sprawdź swoje umiejętności w zadaniach kombinatoryczno-probabilistycznych
questions:
  - question: 'Z pudełka z $7$ kulami (w tym $4$ białymi) losujemy jednocześnie $2$ kule. W rozwiązaniu zapisano $\lvert \Omega \rvert = \frac{7 \cdot 6}{2} = 21$ (bez kolejności) oraz $\lvert A \rvert = 4 \cdot 3 = 12$ (z kolejnością), uzyskując $P(A) = \frac{12}{21} = \frac{4}{7}$. Co jest nie tak z tym rozwiązaniem?'
    options:
      - text: 'Pomieszano dwa niespójne modele: w mianowniku pominięto kolejność (podzielono przez $2$), a w liczniku kolejność zostawiono. Poprawny wynik to $\frac{6}{21} = \frac{2}{7}$.'
        correct: true
      - text: 'Wynik jest poprawny, bo przy losowaniu bez zwracania w liczniku nie wolno dzielić przez $2$.'
        feedback: 'Jeśli w $\lvert \Omega \rvert$ dzielisz przez $2$ (traktując parę $\{b_1, b_2\}$ jako jedną możliwość), to w $\lvert A \rvert$ również każda para białych kul musi być policzona raz: $\frac{4 \cdot 3}{2} = 6$.'
      - text: 'Błąd polega na tym, że przy losowaniu bez zwracania w ogóle nie wolno używać modelu z kolejnością.'
        feedback: 'Model z kolejnością jak najbardziej działa! Daje $\lvert \Omega \rvert = 42$ i $\lvert A \rvert = 12$, czyli $P(A) = \frac{12}{42}$, po skróceniu $\frac{2}{7}$ – ten sam wynik.'
      - text: 'Należało policzyć $\lvert \Omega \rvert = 7 \cdot 7 = 49$.'
        feedback: '$7 \cdot 7$ dotyczy losowania ze zwracaniem, a tu losujemy jednocześnie dwie różne kule.'
    explanation: 'Kluczem jest konsekwencja: oba modele (z kolejnością: $\frac{12}{42}$, oraz bez kolejności: $\frac{6}{21}$) dają ten sam wynik $\frac{2}{7}$. Mieszanie modeli podwaja albo zmniejsza o połowę wynik.'
  - question: 'Rzucamy dwiema symetrycznymi kostkami sześciennymi. Jakie jest prawdopodobieństwo, że na obu kostkach wypadnie **ta sama liczba oczek**?'
    options:
      - text: '$\frac{1}{6}$'
        correct: true
      - text: '$\frac{1}{36}$'
        feedback: '$\frac{1}{36}$ to szansa na jedną konkretną parę, np. dwie szóstki $(6, 6)$. Par o równych wynikach jest sześć: $(1, 1), (2, 2), \ldots, (6, 6)$.'
      - text: '$\frac{1}{12}$'
        feedback: 'Zlicz wszystkie pary na głównej przekątnej tabelki $6 \times 6$ – jest ich dokładnie $6$, więc $\frac{6}{36} = \frac{1}{6}$.'
      - text: '$\frac{5}{6}$'
        feedback: '$\frac{5}{6}$ to prawdopodobieństwo zdarzenia przeciwnego – że na kostkach wypadną **różne** liczby oczek.'
    explanation: 'Na głównej przekątnej tabelki $6 \times 6$ leży $6$ par z równymi wynikami. Stąd $P = \frac{6}{36} = \frac{1}{6}$.'
  - question: 'Z pełnej talii $52$ kart (w której jest $13$ kierów) losujemy kolejno **dwie karty bez zwracania**. Jakie jest prawdopodobieństwo, że obie wylosowane karty to kiery?'
    options:
      - text: '$\frac{1}{17}$'
        correct: true
      - text: '$\frac{1}{16}$'
        feedback: 'Wynik $\frac{13}{52} \cdot \frac{13}{52} = \frac{1}{16}$ odpowiada losowaniu **ze zwracaniem**. Po wyciągnięciu pierwszego kiera w talii zostaje już tylko $12$ kierów na $51$ kart!'
      - text: '$\frac{12}{51}$'
        feedback: '$\frac{12}{51}$ to dopiero prawdopodobieństwo drugiego kroku na drzewku – trzeba je pomnożyć przez prawdopodobieństwo pierwszego kroku $\frac{13}{52}$.'
      - text: '$\frac{25}{103}$'
        feedback: 'Wzdłuż ścieżki drzewka prawdopodobieństwa mnożymy, a nie dodajemy liczników i mianowników.'
    explanation: |
      Wzdłuż gałęzi drzewka bez zwracania mnożymy prawdopodobieństwa kolejnych losowań:

      $$
      P = \frac{13}{52} \cdot \frac{12}{51}
      $$

      Skracamy oba ułamki przed mnożeniem ($\frac{13}{52} = \frac{1}{4}$ oraz $\frac{12}{51} = \frac{4}{17}$):

      $$
      P = \frac{1}{4} \cdot \frac{4}{17} = \frac{1}{17}
      $$
  - question: 'W pudełku są $3$ kule białe i $5$ kul czarnych. Losujemy **dwie kule bez zwracania**. Jakie jest prawdopodobieństwo, że obie wylosowane kule będą **czarne**?'
    options:
      - text: '$\frac{5}{14}$'
        correct: true
      - text: '$\frac{25}{64}$'
        feedback: '$\frac{5}{8} \cdot \frac{5}{8} = \frac{25}{64}$ to wynik dla losowania ze zwracaniem. Bez zwracania w drugim kroku zostają $4$ czarne kule na $7$ wszystkich.'
      - text: '$\frac{5}{7}$'
        feedback: 'Prawdopodobnie policzono $\lvert \Omega \rvert$ bez kolejności ($\frac{8 \cdot 7}{2} = 28$), a $\lvert A \rvert$ z kolejnością ($5 \cdot 4 = 20$), co zawyżyło wynik dwukrotnie!'
      - text: '$\frac{15}{56}$'
        feedback: '$\frac{15}{56}$ odpowiada wylosowaniu najpierw czarnej, a potem białej kuli ($\frac{5}{8} \cdot \frac{3}{7}$).'
    explanation: |
      W modelu z kolejnością (lub wzdłuż gałęzi drzewka):

      $$
      P = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56}
      $$

      Po skróceniu przez $4$ otrzymujemy:

      $$
      P = \frac{5}{14}
      $$

      Ten sam wynik daje model bez kolejności: $\lvert \Omega \rvert = \frac{8 \cdot 7}{2} = 28$ oraz $\lvert A \rvert = \frac{5 \cdot 4}{2} = 10$, skąd $P = \frac{10}{28} = \frac{5}{14}$.
```

## Podsumowanie

- W zadaniach z **dwiema kostkami** niezawodnym narzędziem jest tabelka $6 \times 6$ (sumy układają się na przekątnych, a dla warunków typu „iloczyn parzysty” lub „iloczyn podzielny przez 5” najszybsze jest zdarzenie przeciwne).
- W losowaniu **ze zwracaniem** mianownik pozostaje stały ($\lvert \Omega \rvert = n \cdot n$), natomiast **bez zwracania** pula zmniejsza się o jeden w każdym kolejnym kroku ($n \cdot (n - 1)$ z kolejnością lub $\frac{n(n - 1)}{2}$ bez kolejności).
- Oba spójne modele losowania bez zwracania (z kolejnością oraz bez kolejności) dają **zawsze identyczny wynik $P(A)$** – najważniejsze to nie mieszać ich między licznikiem a mianownikiem.
- W zadaniach z **losowymi liczbami** najpierw metodą pudełek wyznaczasz $\lvert \Omega \rvert$ i $\lvert A \rvert$ (pamiętając o rozbiciu względem zera, gdy trzeba), a dopiero na końcu dzielisz i skracasz ułamek.
- W zadaniach z **talią $52$ kart** ($4$ kolory po $13$ kart) drzewko bez zwracania pozwala od razu zapisać iloczyn ułamków i skrócić je przed mnożeniem.
