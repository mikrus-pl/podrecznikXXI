---
title: "Sprawdzian: kombinatoryka i prawdopodobieństwo"
requirements: ["kl7-8.XII.1", "kl7-8.XII.2"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność stosowania reguły mnożenia w zadaniach z zestawami, kodami i liczbami dwucyfrowymi,'
  - 'zweryfikujesz obliczanie prawdopodobieństwa w doświadczeniach jedno- i dwuetapowych (moneta, kostka, losowanie kul ze zwracaniem i bez zwracania),'
  - 'ocenisz samodzielnie swoje opanowanie całego rozdziału 5 i wskażesz tematy warte ewentualnej powtórki.'
keywords: [sprawdzian, reguła mnożenia, prawdopodobieństwo, dwukrotny rzut kostką, losowanie kul, samoocena]
---

## Jak pracować ze sprawdzianem?

Ten sprawdzian pozwala spokojnie przetestować wszystkie umiejętności z rozdziału „Reguła mnożenia, prawdopodobieństwo i gry strategiczne”. Składa się z **Części I** (8 zadań testowych, w tym zadanie wielokrotnego wyboru jak na egzaminie ósmoklasisty) oraz **Części II** (3 zadania otwarte z pełną punktacją i rozwiązaniem wzorcowym).

```callout
kind: wskazowka
title: Zasady samodzielnego sprawdzianu
text: 'Przygotuj kartkę, długopis i około **40–45 minut** spokoju. Najpierw rozwiąż wszystkie zadania **samodzielnie** – do zadań z dwiema kostkami śmiało naszkicuj na brudno fragment tabelki $6 \times 6$. Dopiero po zapisaniu swoich odpowiedzi sprawdź rozwiązania i policz punkty w tabeli samooceny na końcu lekcji.'
```

## Część I – zadania testowe (8 zadań, po 1 pkt)

W zadaniach 1–7 dokładnie jedna odpowiedź jest poprawna. W zadaniu 8 zaznacz **wszystkie** zdania prawdziwe.

```quiz
title: 'Sprawdzian – część testowa (8 zadań)'
questions:
  - question: 'Zadanie 1. W szkolnej kawiarence jest 4 rodzaje herbat i 7 rodzajów ciastek. Ile różnych zestawów złożonych z jednej herbaty i jednego ciastka można zamówić?'
    options:
      - text: '28'
        correct: true
      - text: '11'
        feedback: 'Tu wybieramy oba elementy (herbatę i ciastko), więc liczby możliwości mnożymy, a nie dodajemy.'
      - text: '21'
        feedback: 'Sprawdź tabliczkę mnożenia: $4 \cdot 7 = 28$.'
      - text: '56'
        feedback: 'Zestaw „herbata + ciastko” ma ustaloną strukturę – nie mnożymy jeszcze razy 2.'
    explanation: 'Z reguły mnożenia: do każdej z 4 herbat można dobrać dowolne z 7 ciastek, co daje $4 \cdot 7 = 28$ zestawów.'
  - question: 'Zadanie 2. Ile liczb dwucyfrowych o RÓŻNYCH cyfrach można utworzyć z cyfr ze zbioru {0, 1, 5, 8, 9}?'
    options:
      - text: '16'
        correct: true
      - text: '20'
        feedback: '20 to liczba dwucyfrowych liczb Z POWTARZANIEM cyfr ($4 \cdot 5$). Tu cyfry muszą być różne!'
      - text: '25'
        feedback: 'Zero nie może stać na pierwszym miejscu, a dodatkowo cyfry nie mogą się powtarzać.'
      - text: '12'
        feedback: 'Po wyborze pierwszej cyfry niezerowej (4 sposoby) na drugim miejscu mogą stać 3 pozostałe cyfry niezerowe ORAZ zero – razem 4 możliwości!'
    explanation: 'Cyfrę dziesiątek wybieramy spośród $\{1, 5, 8, 9\}$ ($4$ sposoby). Cyfrę jedności wybieramy spośród $4$ pozostałych cyfr (w tym $0$). Razem: $4 \cdot 4 = 16$.'
  - question: 'Zadanie 3. W pudełku jest 5 kul czerwonych, 7 białych i 8 zielonych. Losujemy jedną kulę. Jakie jest prawdopodobieństwo, że wylosowana kula NIE jest biała?'
    options:
      - text: '$\frac{13}{20}$'
        correct: true
      - text: '$\frac{7}{20}$'
        feedback: 'To prawdopodobieństwo wylosowania kuli białej – odejmij je od $1$, aby otrzymać zdarzenie dopełniające!'
      - text: '$\frac{3}{5}$'
        feedback: 'Kul innych niż białe jest $5 + 8 = 13$ (nie $12$) spośród $5 + 7 + 8 = 20$ kul.'
      - text: '$\frac{2}{5}$'
        feedback: '$\frac{2}{5} = \frac{8}{20}$ to szansa wyłącznie na kulę zieloną.'
    explanation: |
      Wszystkich kul w pudełku jest:

      $$
      5 + 7 + 8 = 20
      $$

      Skoro prawdopodobieństwo wylosowania kuli białej wynosi $\frac{7}{20}$, to szansa na kulę inną niż biała wynosi:

      $$
      1 - \frac{7}{20} = \frac{13}{20}
      $$
  - question: 'Zadanie 4. Symetryczną monetą rzucono cztery razy i za każdym razem wypadła reszka. Jakie jest prawdopodobieństwo, że w PIĄTYM rzucie wypadnie orzeł?'
    options:
      - text: 'Dokładnie $\frac{1}{2}$'
        correct: true
      - text: 'Większe niż $\frac{1}{2}$, bo moneta musi wyrównać serię reszek'
        feedback: 'Uwaga na błąd hazardzisty! Moneta nie ma pamięci i nie wyrównuje poprzednich serii.'
      - text: 'Mniejsze niż $\frac{1}{2}$, bo reszki mają przewagę'
        feedback: 'W symetrycznej monecie żaden wynik nie zyskuje przewagi po poprzednich rzutach.'
      - text: '$\frac{1}{32}$'
        feedback: '$\frac{1}{32}$ to szansa z góry na konkretny ciąg pięciu wyników, a pytanie dotyczy wyłącznie jednego, piątego rzutu.'
    explanation: 'Każdy rzut symetryczną monetą jest niezależny od poprzednich. W piątym rzucie szansa na orła nadal wynosi dokładnie $\frac{1}{2}$.'
  - question: 'Zadanie 5. Rzucamy dwa razy symetryczną monetą. Jakie jest prawdopodobieństwo, że wypadną RÓŻNE strony (raz orzeł i raz reszka)?'
    options:
      - text: '$\frac{1}{2}$'
        correct: true
      - text: '$\frac{1}{3}$'
        feedback: 'Wszystkich równie prawdopodobnych wyników są 4: $(O,O)$, $(O,R)$, $(R,O)$, $(R,R)$ – nie 3!'
      - text: '$\frac{1}{4}$'
        feedback: 'Pamiętaj o obu kolejnościach: $(O, R)$ oraz $(R, O)$ to dwa osobne sprzyjające wyniki!'
      - text: '$\frac{3}{4}$'
        feedback: '$\frac{3}{4}$ to szansa na co najmniej jednego orła (obejmująca też dwa orły).'
    explanation: 'Spośród 4 równie prawdopodobnych par $\{(O,O), (O,R), (R,O), (R,R)\}$ dokładnie 2 dają różne strony: $(O,R)$ i $(R,O)$. Zatem $P = \frac{2}{4} = \frac{1}{2}$.'
  - question: 'Zadanie 6. Rzucamy dwa razy symetryczną kostką sześcienną. Jakie jest prawdopodobieństwo, że suma oczek wyniesie dokładnie 9?'
    options:
      - text: '$\frac{1}{9}$'
        correct: true
      - text: '$\frac{1}{6}$'
        feedback: '$\frac{1}{6} = \frac{6}{36}$ to prawdopodobieństwo sumy 7. Suma 9 ma 4 pary sprzyjające.'
      - text: '$\frac{1}{12}$'
        feedback: '$\frac{1}{12} = \frac{3}{36}$ odpowiada sumie 10 (lub 4). Dla sumy 9 mamy 4 pary: $(3,6), (4,5), (5,4), (6,3)$.'
      - text: '$\frac{5}{36}$'
        feedback: '5 par daje sumę 8 (lub 6), a suma 9 ma dokładnie 4 pary.'
    explanation: 'Sumę $9$ tworzą pary $(3,6)$, $(4,5)$, $(5,4)$ i $(6,3)$ – razem $4$ wyniki z $36$. Po skróceniu: $\frac{4}{36} = \frac{1}{9}$.'
  - question: 'Zadanie 7. W woreczku są 3 kule czarne i 2 kule białe. Losujemy kolejno dwie kule BEZ ZWRACANIA. Jakie jest prawdopodobieństwo, że obie wylosowane kule są czarne?'
    options:
      - text: '$\frac{3}{10}$'
        correct: true
      - text: '$\frac{9}{25}$'
        feedback: '$\frac{9}{25}$ byłoby wynikiem przy losowaniu ZE ZWRACANIEM ($3 \cdot 3$ z $5 \cdot 5$). Tu losujemy bez zwracania!'
      - text: '$\frac{3}{5}$'
        feedback: '$\frac{3}{5}$ to szansa na czarną kulę w pojedynczym losowaniu, a nie w dwóch kolejnych.'
      - text: '$\frac{1}{5}$'
        feedback: 'Policz jeszcze raz: wszystkich par bez zwracania jest $5 \cdot 4 = 20$, a par dwóch czarnych $3 \cdot 2 = 6$.'
    explanation: |
      Przy losowaniu bez zwracania liczba wszystkich możliwych par wynosi:

      $$
      5 \cdot 4 = 20
      $$

      Par złożonych z dwóch kul czarnych jest:

      $$
      3 \cdot 2 = 6
      $$

      Obliczamy prawdopodobieństwo i skracamy ułamek przez $2$:

      $$
      P = \frac{6}{20} = \frac{3}{10}
      $$
  - question: 'Zadanie 8. Zaznacz WSZYSTKIE zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Prawdopodobieństwo zdarzenia losowego nigdy nie jest większe od $1$.'
        correct: true
      - text: 'Przy jednokrotnym rzucie kostką sześcienną prawdopodobieństwo wyrzucenia liczby pierwszej wynosi $\frac{1}{2}$.'
        correct: true
      - text: 'Przy dwukrotnym rzucie kostką sześcienną suma oczek równa $11$ wypada częściej niż suma równa $4$.'
        feedback: 'Suma $11$ ma tylko 2 pary: $(5,6)$ i $(6,5)$, natomiast suma $4$ ma 3 pary: $(1,3)$, $(2,2)$ i $(3,1)$!'
      - text: 'W grze z $16$ kamykami, w której wolno zabierać $1$, $2$ lub $3$ kamyki (wygrywa biorący ostatni), strategię wygrywającą ma drugi gracz.'
        correct: true
    explanation: 'Prawdziwe są zdania 1, 2 i 4: prawdopodobieństwo zawsze spełnia $0 \le P(A) \le 1$; na kostce są 3 liczby pierwsze ($2, 3, 5$), więc $P = \frac{3}{6} = \frac{1}{2}$; a $16$ jest wielokrotnością $4$, więc w grze w kamyki wygrywa drugi gracz.'
```

## Część II – zadania otwarte (3 zadania, łącznie 10 pkt)

Rozwiąż każde zadanie pisemnie w zeszycie, zapisując pełne rozumowanie i skracając ułamki. Następnie odkryj klucz odpowiedzi i przyznaj sobie punkty.

```reveal
title: 'Zadanie otwarte 1 (3 pkt) – liczby dwucyfrowe parzyste o różnych cyfrach'
prompt: |
  Rozważamy zbiór wszystkich liczb dwucyfrowych od $10$ do $99$.
  (a) Oblicz, ile wśród nich jest liczb **parzystych o różnych cyfrach**. (2 pkt)
  (b) Losujemy jedną liczbę spośród wszystkich liczb dwucyfrowych. Jakie jest prawdopodobieństwo, że wylosowana liczba jest parzysta i ma różne cyfry? (1 pkt)
hint: 'Najwygodniej policzyć wszystkie dwucyfrowe liczby parzyste ($9 \cdot 5$) i odjąć od nich parzyste liczby o jednakowych cyfrach ($22, 44, 66, 88$) – albo rozbić osobno na liczby kończące się na $0$ i kończące się na $2, 4, 6, 8$.'
idea: 'Reguła mnożenia liczy wszystkie liczby parzyste; te z jednakowymi cyframi łatwo wypisać i odjąć. Prawdopodobieństwo to liczba wyników sprzyjających podzielona przez liczbę wszystkich – każda liczba dwucyfrowa ma tę samą szansę wylosowania.'
parts:
  - label: '(a) parzyste o różnych cyfrach (2 pkt)'
    steps:
      - text: 'Cyfra dziesiątek: od $1$ do $9$ – $9$ sposobów; cyfra jedności: $0, 2, 4, 6, 8$ – $5$ sposobów.'
        eq: '9 \cdot 5 = 45'
        op: 'Odejmujemy liczby o jednakowych cyfrach: $22, 44, 66, 88$'
        why: 'Wśród $45$ liczb parzystych dokładnie $4$ mają powtórzoną cyfrę ($00$ nie jest liczbą dwucyfrową). Po ich odjęciu zostają same liczby o różnych cyfrach.'
    final: '45 - 4 = 41'
  - label: '(b) prawdopodobieństwo (1 pkt)'
    steps:
      - text: 'Wszystkich liczb dwucyfrowych: $9$ cyfr dziesiątek razy $10$ cyfr jedności.'
        eq: 'n = 9 \cdot 10 = 90'
        op: 'Dzielimy $41$ przez $90$'
        why: 'Każda liczba dwucyfrowa ma tę samą szansę wylosowania, więc $P = \frac{\text{liczby sprzyjające}}{\text{wszystkie liczby}}$.'
    final: 'P(A) = \frac{41}{90}'
result: '**(a)** Istnieje **$41$** takich liczb (2 pkt). Ten sam wynik daje podział na przypadki: kończące się na $0$ ($9$ liczb) oraz kończące się na $2, 4, 6, 8$ ($4 \cdot 8 = 32$ liczby), razem $9 + 32 = 41$. **(b)** Prawdopodobieństwo wynosi **$P(A) = \frac{41}{90}$** (1 pkt) – ułamek jest nieskracalny, bo $41$ jest liczbą pierwszą.'
```

```reveal
title: 'Zadanie otwarte 2 (3 pkt) – trzy zdarzenia w dwukrotnym rzucie kostką'
prompt: |
  Rzucamy dwa razy symetryczną kostką sześcienną. Oblicz prawdopodobieństwo zdarzeń:
  - $A$ – suma wyrzuconych oczek jest mniejsza niż $6$, (1 pkt)
  - $B$ – iloczyn wyrzuconych oczek jest liczbą nieparzystą, (1 pkt)
  - $C$ – na obu kostkach wypadły **różne** liczby oczek. (1 pkt)
hint: 'Wszystkich par jest $36$. W zdarzeniu $C$ użyj zdarzenia dopełniającego (najpierw policz dublety)!'
idea: 'Wszystkich jednakowo możliwych par przy dwóch rzutach jest $n = 6 \cdot 6 = 36$ (reguła mnożenia), więc $P = \frac{\text{pary sprzyjające}}{36}$. Wynik zapisujemy jako ułamek nieskracalny.'
parts:
  - label: 'zdarzenie $A$ – suma mniejsza niż $6$ (1 pkt)'
    steps:
      - text: '„Mniejsza niż $6$” to suma $2$, $3$, $4$ albo $5$. Suma $2$: $(1,1)$; suma $3$: $(1,2), (2,1)$; suma $4$: $(1,3), (2,2), (3,1)$; suma $5$: $(1,4), (2,3), (3,2), (4,1)$. Razem $1 + 2 + 3 + 4 = 10$ par.'
        eq: 'P(A) = \frac{10}{36}'
        op: 'Skracamy przez $2$'
    final: 'P(A) = \frac{5}{18}'
  - label: 'zdarzenie $B$ – iloczyn nieparzysty (1 pkt)'
    idea: 'Iloczyn jest nieparzysty tylko wtedy, gdy oba czynniki są nieparzyste – jeden parzysty czynnik (ma w sobie dwójkę) robi cały iloczyn parzystym.'
    steps:
      - text: 'W każdym rzucie musi wypaść $1$, $3$ albo $5$, więc sprzyjających par jest $3 \cdot 3 = 9$.'
        eq: 'P(B) = \frac{9}{36}'
        op: 'Skracamy przez $9$: $9 : 9 = 1$, $36 : 9 = 4$'
    final: 'P(B) = \frac{1}{4}'
  - label: 'zdarzenie $C$ – różne liczby oczek (1 pkt)'
    idea: 'Zdarzenie przeciwne $C''$ to dublet – na obu kostkach to samo. Każda para należy albo do $C$, albo do $C''$, więc $P(C) + P(C'') = 1$. Dubletów jest tylko $6$, a par różnych aż $30$ – łatwiej liczyć dublety.'
    steps:
      - text: 'Dublety: $(1,1), (2,2), \dots, (6,6)$ – $6$ par z $36$.'
        eq: 'P(C'') = \frac{6}{36} = \frac{1}{6}'
        op: 'Odejmujemy od $1$'
    final: 'P(C) = 1 - \frac{1}{6} = \frac{5}{6}'
result: '$P(A) = \frac{5}{18}$ (1 pkt), $P(B) = \frac{1}{4}$ (1 pkt), $P(C) = \frac{5}{6}$ (1 pkt).'
```

```reveal
title: 'Zadanie otwarte 3 (4 pkt) – ze zwracaniem kontra bez zwracania'
prompt: |
  W pudełku są **4 kulki niebieskie** i **3 kulki pomarańczowe** (razem $7$ kulek).
  (a) Losujemy kolejno dwie kulki **ze zwracaniem**. Oblicz prawdopodobieństwo wylosowania dwóch kulek **tego samego koloru**. (1,5 pkt)
  (b) Losujemy kolejno dwie kulki **bez zwracania**. Oblicz prawdopodobieństwo wylosowania dwóch kulek **tego samego koloru**. (1,5 pkt)
  (c) W którym z tych dwóch wariantów szansa na ten sam kolor jest większa? Uzasadnij rachunkiem (bez kalkulatora!). (1 pkt)
hint: 'Zdarzenie „ten sam kolor” to: dwie niebieskie ALBO dwie pomarańczowe. W podpunkcie (c) sprowadź oba ułamki do wspólnego mianownika $49$!'
idea: 'Ten sam kolor to dwie niebieskie **albo** dwie pomarańczowe – te grupy się wykluczają, więc liczby par dodajemy. Pary liczymy regułą mnożenia: ze zwracaniem w drugim losowaniu znów jest $7$ kulek, bez zwracania – $6$, a z wylosowanego koloru o jedną mniej.'
parts:
  - label: '(a) ze zwracaniem (1,5 pkt)'
    steps:
      - text: 'Wszystkich par: $7 \cdot 7 = 49$. Dwie niebieskie: $4 \cdot 4 = 16$ par, dwie pomarańczowe: $3 \cdot 3 = 9$ par.'
        eq: '16 + 9 = 25'
        op: 'Dzielimy przez liczbę wszystkich par'
    final: 'P_1 = \frac{25}{49}'
  - label: '(b) bez zwracania (1,5 pkt)'
    steps:
      - text: 'Wszystkich par: $7 \cdot 6 = 42$. Dwie niebieskie: $4 \cdot 3 = 12$ par, dwie pomarańczowe: $3 \cdot 2 = 6$ par.'
        eq: '12 + 6 = 18'
        op: 'Dzielimy przez liczbę wszystkich par'
      - eq: 'P_2 = \frac{18}{42}'
        op: 'Skracamy przez $6$: $18 : 6 = 3$, $42 : 6 = 7$'
    final: 'P_2 = \frac{3}{7}'
  - label: '(c) porównanie obu wariantów (1 pkt)'
    idea: 'Ułamki o tym samym mianowniku porównujemy po licznikach. Rozszerzamy $\frac{3}{7}$ do mianownika $49$ – licznik i mianownik mnożymy przez $7$, więc wartość się nie zmienia.'
    steps:
      - eq: 'P_2 = \frac{3 \cdot 7}{7 \cdot 7} = \frac{21}{49}'
        op: 'Porównujemy liczniki: $25 > 21$'
        why: 'Przy jednakowym mianowniku całość jest podzielona na tyle samo równych części, więc więcej takich części to więcej.'
    final: '\frac{25}{49} > \frac{21}{49}'
result: '**(a)** $P_1 = \frac{25}{49}$ (1,5 pkt), **(b)** $P_2 = \frac{3}{7}$ (1,5 pkt), **(c)** większa szansa jest w losowaniu **ze zwracaniem** (1 pkt). Potwierdza to intuicja: po odłożeniu pierwszej kulki bez zwracania w pudełku zostaje mniej kulek tego samego koloru, więc trudniej trafić parę.'
```

## Samoocena: sprawdź swój wynik i zaplanuj kolejny krok

Zsumuj punkty z Części I (maksymalnie **8 pkt**) oraz Części II (maksymalnie **10 pkt**) – łącznie do zdobycia było **18 punktów**.

| Twój wynik | Co to oznacza? |
|---|---|
| **16–18 pkt** | Świetny wynik! Masz pełną kontrolę nad regułą mnożenia, tabelkami i prawdopodobieństwem – śmiało ruszaj do ostatniego rozdziału! |
| **12–15 pkt** | Bardzo solidny poziom! Zajrzyj w tabeli poniżej tylko do tych 1–2 lekcji, w których pojawiły się drobne potknięcia. |
| **8–11 pkt** | Dobre podstawy, ale warto jeszcze poćwiczyć zadania dwuetapowe i pułapki z zerem oraz dopełnieniem. Przerób ponownie zadania z lekcji powtórkowej. |
| **0–7 pkt** | Nie zniechęcaj się – kombinatoryka i prawdopodobieństwo potrafią początkowo mylić intuicję! Przejdź spokojnie przez pierwsze trzy lekcje rozdziału i zrób notatkę ze wzorami. |

Sprawdź dokładnie, do której lekcji warto wrócić w razie konkretnej pomyłki:

| Jeśli trudność sprawiło zadanie... | Wróć do lekcji |
|---|---|
| Zad. 1, Zad. 2 lub Otwarte 1 (zestawy, zero na początku, powtarzanie cyfr) | Reguła mnożenia: jak zliczać pary bez wypisywania wszystkiego |
| Zad. 3, Zad. 4 lub Zad. 8 (dopełnienie, liczby pierwsze, błąd hazardzisty) | Doświadczenia losowe i prawdopodobieństwo: rzut kostką, monetą i kule |
| Zad. 5, Zad. 6, Zad. 7, Otwarte 2 lub Otwarte 3 (dwa rzuty, tabelka 6 × 6, ze zwracaniem / bez zwracania) | Dwa rzuty i losowanie kul: tabelka możliwości w akcji |
| Zad. 8 – stwierdzenie o grze w 16 kamyków | Projekt: gry strategiczne – jak odkryć strategię wygrywającą? |
