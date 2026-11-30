---
title: "Zliczanie i prawdopodobieństwo w zadaniach z kostkami, kartami i losowaniem bez zwracania"
requirements: ["I.12", "V.1"]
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

Wyobraź sobie taką grę na przerwie. Rzucacie dwiema uczciwymi sześciennymi kostkami i **mnożycie** dwie wyrzucone liczby oczek. Ktoś proponuje zakład: „Jeżeli iloczyn będzie **parzysty**, wygrywasz Ty. Jeśli **nieparzysty**, wygrywam ja. Uczciwy zakład – pół na pół, zgoda?”.

Brzmi sprawiedliwie? Zanim podasz rękę, sprawdź liczby! Okazuje się, że iloczyn parzysty wypada aż w **$75\%$ rzutów**, a nieparzysty zaledwie w **$25\%$**! Kto obstawia parzysty iloczyn, wygrywa średnio trzy razy częściej!

Dlaczego tak się dzieje? Kiedy mnożysz dwie liczby całkowite $a \cdot b$, wynik jest parzysty, gdy parzysta jest pierwsza liczba, druga liczba **albo** obie naraz. Natomiast wynik jest **nieparzysty wyłącznie wtedy, gdy OBA czynniki są nieparzyste**! Na każdej kostce są tylko $3$ wyniki nieparzyste ($1, 3, 5$), więc sprawdźmy to na liczbach:

```derivation
title: 'Sprawdźmy zakład na liczbach: szansa na iloczyn parzysty'
steps:
  - label: 'Krok 1 – Wszystkie możliwe wyniki rzutu dwiema kostkami'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Liczymy zdarzenie przeciwne $A''$: obie liczby oczek są nieparzyste'
    why: 'Zamiast zliczać $27$ par dających iloczyn parzysty, szybciej policzyć pary o iloczynie nieparzystym – wtedy na każdej kostce musi wypaść $1$, $3$ albo $5$.'
  - label: 'Krok 2 – Wyniki dające iloczyn nieparzysty'
    eq: '\lvert A'' \rvert = 3 \cdot 3 = 9'
    op: 'Obliczamy prawdopodobieństwo zdarzenia przeciwnego $P(A'')$'
    why: 'Dzielimy liczbę par nieparzystych przez wszystkie $36$ równoprawnych par.'
  - eq: 'P(A'') = \frac{9}{36} = \frac{1}{4}'
    op: 'Odejmujemy $P(A'')$ od $1$, aby otrzymać $P(\text{iloczyn parzysty})$'
    why: 'Zdarzenia „iloczyn parzysty” i „iloczyn nieparzysty” dopełniają się do całej przestrzeni $\Omega$.'
  - label: 'Krok 3 – Szansa na iloczyn parzysty'
    eq: 'P(\text{iloczyn parzysty}) = 1 - \frac{1}{4} = \frac{3}{4} = 75\%'
result: 'Iloczyn parzysty wypada z prawdopodobieństwem $\frac{3}{4} = 75\%$, czyli trzy razy częściej niż nieparzysty!'
```

W tej lekcji połączysz kombinatorykę z rachunkiem prawdopodobieństwa w czterech najważniejszych typach zadań: z kostkami, kulami, losowymi liczbami oraz talią kart.

## Warsztat 1: Tabelka 6 × 6 – niezawodna mapa dla dwóch kostek

Gdy w zadaniu pojawia się dwukrotny rzut kostką (albo jednoczesny rzut dwiema kostkami), przestrzeń $\Omega$ liczy $\lvert \Omega \rvert = 6 \cdot 6 = 36$ równoprawnych par $(a, b)$. W kilkanaście sekund możesz naszkicować na brudno tabelkę $6 \times 6$ i **zobaczyć** rozwiązanie zamiast zgadywać.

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

To jedno z najważniejszych pytań w całym rachunku prawdopodobieństwa. Sprawdź je na konkretnym pudełku, w którym leży **$5$ ponumerowanych kul**:

- **$3$ kule białe** (numery $1, 2, 3$),
- **$2$ kule czarne** (numery $4, 5$).

Szukamy prawdopodobieństwa zdarzenia $A$: **wylosowano dwie kule białe**.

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
steps:
  - label: 'Model bez kolejności (iloraz liczb par nieuporządkowanych)'
    eq: 'P(A) = \frac{\frac{3 \cdot 2}{2}}{\frac{5 \cdot 4}{2}}'
    op: 'Mnożymy licznik i mianownik głównego ułamka przez $2$'
    why: 'Dzielenie przez $2$ występuje w obu miejscach – dwójki po prostu się skracają, dając dokładnie wzór z modelu z kolejnością.'
  - label: 'Przejście do modelu z kolejnością'
    eq: 'P(A) = \frac{3 \cdot 2}{5 \cdot 4}'
    op: 'Skracamy $2$ z $4$ i obliczamy ułamek'
    why: 'Niezależnie od wybranego spójnego modelu otrzymujemy tę samą wartość prawdopodobieństwa.'
  - eq: 'P(A) = \frac{3}{10}'
result: 'Spójny wybór modelu zawsze prowadzi do tego samego wyniku $P(A) = \frac{3}{10}$.'
```

Sprawdź dla pewności drugie zdarzenie z tego samego pudełka – **kule różnych kolorów**:
- W Modelu I (z kolejnością): najpierw biała, potem czarna ($3 \cdot 2 = 6$) **albo** najpierw czarna, potem biała ($2 \cdot 3 = 6$). Razem $12$ par na $20$, czyli $P(\text{różne kolory}) = \frac{12}{20}$, po skróceniu $\frac{3}{5}$.
- W Modelu II (bez kolejności): wybieramy $1$ z $3$ białych **i** $1$ z $2$ czarnych, czyli $3 \cdot 2 = 6$ par (tu nie mnożymy razy $2$, bo para $\{\text{biała}, \text{czarna}\}$ nie ma kolejności!). Na $10$ wszystkich par daje to $P(\text{różne kolory}) = \frac{6}{10}$, czyli również $\frac{3}{5}$.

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
title: 'Przykład 1: Od pudełek do prawdopodobieństwa krok po kroku'
steps:
  - label: 'Krok 1 – Liczba wszystkich wyników (Ω)'
    text: 'Liczba 3-cyfrowa o różnych cyfrach: pierwsze pudełko bez zera ($9$ możliwości), drugie z zerem bez pierwszej cyfry ($9$ możliwości), trzecie bez dwóch użytych ($8$ możliwości).'
    eq: '\lvert \Omega \rvert = 9 \cdot 9 \cdot 8 = 648'
    op: 'Rozbijamy liczby podzielne przez $5$ na dwa rozłączne przypadki: koniec na $0$ i koniec na $5$'
    why: 'Zero jest wyjątkowe, ponieważ nie może stać na pierwszym miejscu. Osobne policzenie obu końcówek chroni przed błędem w pierwszym pudełku.'
  - label: 'Krok 2 – Przypadek I: ostatnia cyfra to 0'
    text: 'Na końcu stoi $0$ ($1$ wybór). W pierwszym pudełku zostaje $9$ cyfr, a w drugim $8$:'
    eq: '\lvert A_1 \rvert = 9 \cdot 8 \cdot 1 = 72'
    op: 'Obliczamy przypadek II: ostatnia cyfra to $5$'
    why: 'Oba przypadki są rozłączne, więc na końcu dodamy liczby otrzymanych wyników.'
  - label: 'Krok 3 – Przypadek II: ostatnia cyfra to 5'
    text: 'Na końcu stoi $5$ ($1$ wybór). W pierwszym pudełku odpadają $0$ oraz $5$ ($8$ wyborów), a na środek wraca $0$ ($8$ wyborów):'
    eq: '\lvert A_2 \rvert = 8 \cdot 8 \cdot 1 = 64'
    op: 'Sumujemy oba rozłączne przypadki (reguła dodawania)'
    why: 'Zbiór $A$ wszystkich liczb podzielnych przez $5$ jest sumą rozłącznych zbiorów $A_1$ i $A_2$.'
  - label: 'Krok 4 – Łączna liczba wyników sprzyjających'
    eq: '\lvert A \rvert = 72 + 64 = 136'
    op: 'Obliczamy prawdopodobieństwo klasyczne $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$'
    why: 'Wszystkie $648$ liczb losujemy z jednakowym prawdopodobieństwem.'
  - label: 'Krok 5 – Prawdopodobieństwo i skrócenie ułamka'
    eq: 'P(A) = \frac{136}{648}'
    op: 'Skracamy licznik i mianownik przez $8$'
    why: 'Mamy $136 = 8 \cdot 17$ oraz $648 = 8 \cdot 81$, a liczby $17$ i $81$ nie mają wspólnych dzielników większych od $1$.'
  - eq: 'P(A) = \frac{17}{81} \approx 0{,}210'
    note: 'Szybka kontrola intuicji: wśród wszystkich liczb naturalnych co piąta ($20\%$) dzieli się przez $5$. Wynik ok. $21\%$ jest minimalnie wyższy dlatego, że końcówka $0$ uwalnia w pierwszym pudełku $9$ zamiast $8$ cyfr.'
result: 'Szukane prawdopodobieństwo wynosi $P(A) = \frac{17}{81}$ (około $21\%$).'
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
title: 'Przykład 2: Obliczenia na drzewku bez zwracania (ze skracaniem przed mnożeniem)'
steps:
  - label: 'Część a) – Dwa asy (gałąź As → As)'
    eq: 'P(\text{dwa asy}) = \frac{4}{52} \cdot \frac{3}{51}'
    op: 'Skracamy ułamki przed mnożeniem ($\frac{4}{52} = \frac{1}{13}$ oraz $\frac{3}{51} = \frac{1}{17}$)'
    why: 'Skracanie przed mnożeniem oszczędza dużych rachunków: zamiast $52 \cdot 51 = 2\,652$ mnożymy tylko $13 \cdot 17 = 221$.'
  - eq: 'P(\text{dwa asy}) = \frac{1}{13} \cdot \frac{1}{17} = \frac{1}{221}'
    op: 'Przechodzimy do części b) – dwie rozłączne gałęzie dla dokładnie jednego asa'
    why: 'Dokładnie jeden as wypada na ścieżce $\text{As} \to \text{Inna}$ albo $\text{Inna} \to \text{As}$, więc prawdopodobieństwa tych dwóch gałęzi dodajemy.'
  - label: 'Część b) – Dokładnie jeden as'
    eq: 'P(\text{dokładnie 1 as}) = \frac{4}{52} \cdot \frac{48}{51} + \frac{48}{52} \cdot \frac{4}{51}'
    op: 'Zauważamy, że oba składniki są równe, i skracamy ułamki'
    why: 'Mnożenie jest przemienne, więc obie ścieżki dają tę samą liczbę. Skracamy $\frac{4}{52} = \frac{1}{13}$ oraz $\frac{48}{51} = \frac{16}{17}$ (przez $3$).'
  - eq: 'P(\text{dokładnie 1 as}) = 2 \cdot \frac{1}{13} \cdot \frac{16}{17} = \frac{32}{221}'
    op: 'Wykonujemy test kontrolny na gałęzi „zero asów”'
    why: 'Suma prawdopodobieństw wszystkich trzech możliwych wyników ($2$ asy, $1$ as, $0$ asów) musi wynosić dokładnie $1$.'
  - label: 'Test kontrolny – Gałąź „zero asów” i suma szans'
    eq: 'P(\text{zero asów}) = \frac{48}{52} \cdot \frac{47}{51}'
    op: 'Skracamy $\frac{48}{52}$ przez $4$ (do $\frac{12}{13}$), a następnie $12$ z $51$ przez $3$'
    why: 'Otrzymujemy wspólny mianownik $13 \cdot 17 = 221$.'
  - eq: 'P(\text{zero asów}) = \frac{4 \cdot 47}{13 \cdot 17} = \frac{188}{221}'
    op: 'Dodajemy szanse wszystkich trzech przypadków'
    why: 'Wynik równy $1$ potwierdza brak błędów w rachunkach.'
  - eq: '\frac{1}{221} + \frac{32}{221} + \frac{188}{221} = \frac{221}{221} = 1'
result: 'a) $P(\text{dwa asy}) = \frac{1}{221}$; b) $P(\text{dokładnie 1 as}) = \frac{32}{221}$.'
```

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1: Dwie kostki i iloczyn podzielny przez 5'
prompt: 'Rzucamy dwiema symetrycznymi sześciennymi kostkami do gry. Oblicz prawdopodobieństwo, że **iloczyn** wyrzuconych liczb oczek jest podzielny przez $5$.'
hint: 'Liczba $5$ jest liczbą pierwszą! Iloczyn dwóch wyników od $1$ do $6$ dzieli się przez $5$ wyłącznie wtedy, gdy na **co najmniej jednej** kostce wypadła piątka. Użyj zdarzenia przeciwnego!'
steps:
  - label: 'Krok 1 – Przestrzeń zdarzeń elementarnych'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Przechodzimy do zdarzenia przeciwnego $A''$: iloczyn nie dzieli się przez $5$'
    why: 'Ponieważ $5$ jest liczbą pierwszą, iloczyn nie dzieli się przez $5$ dokładnie wtedy, gdy na żadnej kostce nie wypadła piątka – łatwiej policzyć ten jeden przypadek.'
  - label: 'Krok 2 – Liczba i prawdopodobieństwo wyników w zdarzeniu przeciwnym'
    text: 'Na każdej kostce zostaje po $5$ dozwolonych wyników ($1, 2, 3, 4, 6$):'
    eq: '\lvert A'' \rvert = 5 \cdot 5 = 25'
    op: 'Dzielimy $\lvert A'' \rvert$ przez $\lvert \Omega \rvert = 36$'
    why: 'Wszystkie $36$ par są jednakowo prawdopodobne.'
  - eq: 'P(A'') = \frac{25}{36}'
    op: 'Stosujemy wzór na zdarzenie przeciwne $P(A) = 1 - P(A'')$'
    why: 'Zdarzenia $A$ i $A''$ są rozłączne i obejmują wszystkie możliwe wyniki.'
  - label: 'Krok 3 – Prawdopodobieństwo zdarzenia A'
    eq: 'P(A) = 1 - \frac{25}{36} = \frac{11}{36}'
result: 'Prawdopodobieństwo, że iloczyn oczek jest podzielny przez $5$, wynosi $P(A) = \frac{11}{36}$.'
```

```reveal
title: 'Zadanie 2: Dwie kule tego samego koloru bez zwracania'
prompt: 'W urnie znajduje się $6$ kul zielonych i $4$ kule czerwone (razem $10$ kul). Losujemy jednocześnie dwie kule (bez zwracania). Oblicz prawdopodobieństwo, że **obie wylosowane kule mają ten sam kolor**.'
hint: 'Wybierz jeden spójny model (z kolejnością albo bez kolejności) i dodaj dwa rozłączne przypadki: „obie zielone” albo „obie czerwone”.'
steps:
  - label: 'Krok 1 – Wybór spójnego modelu (z kolejnością)'
    text: 'Z $10$ kul wybieramy kolejno dwie bez zwracania:'
    eq: '\lvert \Omega \rvert = 10 \cdot 9 = 90'
    op: 'Liczymy pary z dwiema kulami zielonymi'
    why: 'W obu miejscach (w $\lvert \Omega \rvert$ i w $\lvert A \rvert$) konsekwentnie uwzględniamy kolejność losowania.'
  - label: 'Krok 2 – Rozłączne przypadki sprzyjające'
    eq: '\lvert A_{\text{zielone}} \rvert = 6 \cdot 5 = 30'
    op: 'Liczymy pary z dwiema kulami czerwonymi'
    why: 'Wybieramy kolejno dwie z $4$ kul czerwonych bez powtórzeń.'
  - eq: '\lvert A_{\text{czerwone}} \rvert = 4 \cdot 3 = 12'
    op: 'Dodajemy oba rozłączne przypadki'
    why: 'Para kul nie może być jednocześnie zielona i czerwona, więc stosujemy regułę dodawania.'
  - eq: '\lvert A \rvert = 30 + 12 = 42'
    op: 'Obliczamy prawdopodobieństwo i skracamy ułamek przez $6$'
    why: 'Dzielimy liczbę wyników sprzyjających przez liczbę wszystkich uporządkowanych par.'
  - label: 'Krok 3 – Prawdopodobieństwo końcowe'
    eq: 'P(A) = \frac{42}{90} = \frac{7}{15}'
    note: 'Dla porównania w modelu bez kolejności: $\lvert \Omega \rvert = \frac{10 \cdot 9}{2} = 45$, zielone $\frac{6 \cdot 5}{2} = 15$, czerwone $\frac{4 \cdot 3}{2} = 6$, co daje $P(A) = \frac{21}{45} = \frac{7}{15}$ – identyczny wynik!'
result: 'Prawdopodobieństwo wylosowania dwóch kul tego samego koloru wynosi $P(A) = \frac{7}{15}$.'
```

```reveal
title: 'Zadanie 3: Losowa liczba 3-cyfrowa ze zbioru {1, 2, 3, 4, 5}'
prompt: 'Ze zbioru cyfr $\{1, 2, 3, 4, 5\}$ tworzymy losowo liczbę **3-cyfrową o różnych cyfrach**. Oblicz prawdopodobieństwo, że otrzymana liczba będzie **parzysta**.'
hint: 'Policz $\lvert \Omega \rvert$ metodą pudełek (bez zera w zbiorze!), a następnie policz liczby parzyste, zaczynając od ostatniego pudełka.'
steps:
  - label: 'Krok 1 – Liczba wszystkich liczb 3-cyfrowych o różnych cyfrach'
    text: 'W zbiorze $\{1, 2, 3, 4, 5\}$ nie ma zera, więc w kolejnych pudełkach mamy $5$, $4$ oraz $3$ wybory:'
    eq: '\lvert \Omega \rvert = 5 \cdot 4 \cdot 3 = 60'
    op: 'Liczymy liczby parzyste, zaczynając od ostatniego pudełka'
    why: 'Warunek parzystości dotyczy ostatniej cyfry – zawsze wypełniamy najpierw pudełko z ograniczeniem.'
  - label: 'Krok 2 – Liczba wyników sprzyjających (liczby parzyste)'
    text: 'Na końcu musi stać $2$ albo $4$ ($2$ możliwości). Na pierwszym miejscu może stać dowolna z $4$ pozostałych cyfr, a na środkowym z $3$:'
    eq: '\lvert A \rvert = 4 \cdot 3 \cdot 2 = 24'
    op: 'Obliczamy prawdopodobieństwo klasyczne i skracamy przez $12$'
    why: 'Wszystkie $60$ liczb losujemy z jednakową szansą.'
  - label: 'Krok 3 – Prawdopodobieństwo zdarzenia A'
    eq: 'P(A) = \frac{24}{60} = \frac{2}{5} = 0{,}4'
    note: 'Piękna intuicja: spośród pięciu równoprawnych cyfr dwie są parzyste, więc szansa na cyfrę parzystą na ostatnim miejscu wynosi dokładnie $\frac{2}{5}$.'
result: 'Prawdopodobieństwo otrzymania liczby parzystej wynosi $P(A) = \frac{2}{5}$ (czyli $0{,}4$).'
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
