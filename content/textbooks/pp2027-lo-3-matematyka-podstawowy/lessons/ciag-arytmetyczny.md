---
title: "Ciąg arytmetyczny: stały krok r, wzór na n-ty wyraz i sprytna sztuczka Gaussa na sumę"
requirements: ["I.8", "I.9"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz intuicyjnie, skąd bierze się czynnik $(n - 1)$ we wzorze $a_n = a_1 + (n - 1)r$,'
  - 'zastosujesz własność średniej arytmetycznej sąsiadów $a_n = \frac{a_{n-1} + a_{n+1}}{2}$,'
  - 'wyprowadzisz metodą parowania Gaussa oba wzory na sumę $S_n$ początkowych wyrazów ciągu arytmetycznego,'
  - 'wyznaczysz brakujące elementy ciągu ($a_1$, $r$, $n$ lub $S_n$) na podstawie podanych informacji.'
keywords: [ciąg arytmetyczny, różnica ciągu, wzór ogólny, suma ciągu arytmetycznego, metoda Gaussa, średnia arytmetyczna, wyraz środkowy]
---

## Dziewięcioletni Gauss i zadanie „na pół godziny spokoju”

Pod koniec XVIII wieku nauczyciel w szkole podstawowej w niemieckim Brunszwiku chciał zająć klasę na dłuższy czas, więc polecił uczniom dodać do siebie wszystkie liczby naturalne od $1$ do $100$:

$$
1 + 2 + 3 + \dots + 98 + 99 + 100
$$

Zanim inne dzieci zdążyły przekroczyć dziesiątkę, dziewięcioletni Carl Friedrich Gauss – przyszły „książę matematyków” – położył swoją tabliczkę na biurku z jedną liczbą: **$5050$**.

Jak dokonał tego w kilkanaście sekund? Nie dodawał liczb po kolei! Zauważył, że jeśli połączy **pierwszą liczbę z ostatnią**, **drugą z przedostatnią**, **trzecią z trzecią od końca**, to każda para daje tę samą sumę $101$:

```text
   1  +  2  +  3  + ... +  50
   |     |     |           |
  100 + 99  + 98  + ... +  51
  ---   ---   ---         ---
  101   101   101         101    <-- razem 50 par po 101!
```

Skoro ze $100$ liczb powstaje dokładnie $50$ par, a każda daje $101$, wynik to po prostu $50 \cdot 101 = 5050$. Ta genialna obserwacja kryje w sobie cały sekret **ciągu arytmetycznego**!

## Głębokie dlaczego #1: schody i słynne (n − 1) kroków

Ciąg nazywamy **arytmetycznym**, gdy każdy kolejny wyraz (począwszy od drugiego) powstaje przez dodanie do poprzedniego wyrazu tej samej stałej liczby $r$, zwanej **różnicą ciągu**:

$$
a_{n+1} = a_n + r \qquad \text{czyli} \qquad a_{n+1} - a_n = r
$$

Monotoniczność ciągu arytmetycznego widać natychmiast po znaku różnicy $r$:
- gdy $r > 0$ – ciąg jest **rosnący** (wchodzimy po schodach w górę),
- gdy $r < 0$ – ciąg jest **malejący** (schodzimy po schodach w dół),
- gdy $r = 0$ – ciąg jest **stały** (stoimy na jednym poziomie).

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: Schody o stałym stopniu r
caption: 'Każdy słupek to wyraz ciągu, a każdy stopień schodów to krok +r. Kliknij słupek albo przesuń suwak n – kroki od startu do wybranego wyrazu zapalą się na zielono.'
height: 460
params: { tryb: ciagi, rodzaj: arytmetyczny }
controls:
  - { id: a1, label: 'Pierwszy wyraz a₁', type: slider, min: -10, max: 20, step: 1, value: 2 }
  - { id: r, label: 'Różnica r', type: slider, min: -5, max: 5, step: 1, value: 3 }
  - { id: ile, label: 'Ile wyrazów', type: slider, min: 2, max: 12, step: 1, value: 10 }
  - { id: n, label: 'Wybrany wyraz n', type: slider, min: 1, max: 12, step: 1, value: 1 }
steps:
  - title: Start na pierwszym stopniu
    text: 'Ciąg $2, 5, 8, 11, \dots$ zaczyna się od $a_1 = 2$, a każdy następny wyraz to poprzedni plus $r = 3$. Na pierwszym stopniu już stoisz – zero kroków.'
    focus: wyraz
    state: { a1: 2, r: 3, ile: 10, n: 1 }
  - title: Czwarty stopień – trzy kroki
    text: 'Do $a_4$ prowadzą tylko $3$ kroki: $a_4 = 2 + 3 \cdot 3 = 11$. Zielonych stopni jest o jeden mniej, niż wynosi numer wyrazu.'
    state: { a1: 2, r: 3, ile: 10, n: 4 }
  - title: Dziesiąty stopień – dziewięć kroków
    text: 'Do $a_{10}$ jest $9$ kroków: $a_{10} = 2 + 9 \cdot 3 = 29$. Ogólnie do $n$-tego stopnia prowadzi $n - 1$ kroków, czyli $a_n = a_1 + (n - 1)r$.'
    state: { a1: 2, r: 3, ile: 10, n: 10 }
  - title: Przeskok z a₄ do a₁₀
    text: 'Między $a_4 = 11$ a $a_{10} = 29$ jest $10 - 4 = 6$ stopni, więc $6r = 29 - 11 = 18$ i $r = 3$. Cofając się z $a_4$ o $3$ stopnie, dostajesz $a_1 = 11 - 9 = 2$.'
    focus: krok
    state: { a1: 2, r: 3, ile: 10, n: 10, z: 4 }
  - title: Schody w dół
    text: 'Dla $r < 0$ schodzimy: $a_1 = 10$ i $r = -2$ dają $10, 8, 6, 4, \dots$ – ciąg malejący. Ustaw suwakiem $r = 0$: wszystkie stopnie znajdą się na jednej wysokości.'
    state: { a1: 10, r: -2, ile: 8, n: 0 }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Słupki o wysokościach $a_1, a_2, a_3, \dots$ nad kolejnymi numerami $n$.'
  - id: krok
    name: Stopnie +r
    text: 'Każdy stopień podnosi (albo obniża) wysokość o tę samą liczbę $r$ – różnicę ciągu.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij słupek albo przesuń suwak $n$ – u góry pojawi się rachunek $a_n = a_1 + (n - 1)r$.'
```

### Dlaczego we wzorze na aₙ stoi (n − 1), a nie n?

Wiele osób odruchowo pisze błędnie $a_1 + n \cdot r$. Żeby raz na zawsze wyleczyć się z tej pomyłki, wyobraź sobie schody ponumerowane od $1$ w górę, gdzie każdy stopień jest wyższy od poprzedniego o $r$:

```text
                                            [ a_4 = a_1 + 3r ]
                                     +r  __/
                            [ a_3 = a_1 + 2r ]
                     +r  __/
            [ a_2 = a_1 + 1r ]
     +r  __/
   [ a_1 ]   <-- tutaj juz stoisz na starcie!
```

Stoisz już na **pierwszym** stopniu ($a_1$). Aby wejść:
- na **2.** stopień, robisz **$1$ krok** ($a_2 = a_1 + 1 \cdot r$),
- na **3.** stopień, robisz **$2$ kroki** ($a_3 = a_1 + 2 \cdot r$),
- na **10.** stopień, robisz **$9$ kroków** ($a_{10} = a_1 + 9r$),
- na **$n$-ty** stopień, robisz zawsze **$n - 1$ kroków**!

```callout
kind: definicja
title: Wzór na n-ty wyraz ciągu arytmetycznego
text: 'Dla każdego ciągu arytmetycznego o pierwszym wyrazie $a_1$ i różnicy $r$ wyraz o numerze $n \in \mathbb{N}_+$ wyraża się wzorem $a_n = a_1 + (n - 1)r$. Ogólniej, aby przejść od wyrazu $a_k$ do wyrazu $a_n$, wykonujemy dokładnie $(n - k)$ kroków: $a_n = a_k + (n - k)r$.'
```

Ten drugi zapis („przeskok po schodach”) oszczędza mnóstwo czasu – pozwala wyznaczyć różnicę $r$ oraz pierwszy wyraz $a_1$ bez budowania układu dwóch równań.

```derivation
title: 'Przykład – Szybki przeskok po schodach (a₄ = 11, a₁₀ = 29)'
intro: 'Wyznaczmy różnicę $r$ oraz pierwszy wyraz $a_1$ ciągu arytmetycznego, w którym $a_4 = 11$ oraz $a_{10} = 29$.'
steps:
  - label: 'Krok 1 – Liczba kroków między wyrazami'
    eq: 'a_{10} - a_4 = (10 - 4)r'
    op: 'Obliczamy różnicę indeksów i podstawiamy $a_4 = 11$ oraz $a_{10} = 29$'
    why: 'Od $4.$ do $10.$ stopnia schodów jest dokładnie $10 - 4 = 6$ jednakowych kroków o różnicę $r$.'
  - eq: '29 - 11 = 6r'
    op: 'Wykonujemy odejmowanie po lewej stronie'
    why: 'Upraszczamy lewą stronę, aby wyizolować iloczyn $6r$.'
  - eq: '18 = 6r'
    op: 'Dzielimy obie strony równania przez $6$'
    why: 'Wyznaczamy pojedynczą różnicę $r$; dzielenie przez niezerową liczbę $6$ daje równanie równoważne.'
  - eq: 'r = 3'
    op: 'Cofamy się o $3$ kroki z $a_4$ do $a_1$'
    why: 'Skoro $a_4 = a_1 + 3r$, to po przeniesieniu $3r$ na drugą stronę otrzymujemy $a_1 = a_4 - 3r$.'
  - label: 'Krok 2 – Wyznaczenie pierwszego wyrazu'
    eq: 'a_1 = a_4 - 3r'
    op: 'Podstawiamy $a_4 = 11$ oraz $r = 3$'
    why: 'Znamy już czwarty wyraz oraz długość jednego kroku $r$.'
  - eq: 'a_1 = 11 - 3 \cdot 3'
    op: 'Wykonujemy mnożenie, a następnie odejmowanie'
    why: 'Najpierw obliczamy $3 \cdot 3 = 9$, a potem $11 - 9 = 2$.'
  - eq: 'a_1 = 2'
result: 'Szukany ciąg arytmetyczny ma różnicę $r = 3$ oraz pierwszy wyraz $a_1 = 2$.'
```

## Głębokie dlaczego #2: skąd wzięła się nazwa „ciąg arytmetyczny”?

Weź dowolne trzy kolejne wyrazy ciągu arytmetycznego: $a_{n-1}$, $a_n$, $a_{n+1}$ (dla $n \ge 2$). Lewy sąsiad leży dokładnie o krok $r$ niżej od środka, a prawy sąsiad – dokładnie o krok $r$ wyżej.

```derivation
title: 'Wyprowadzenie – Średnia arytmetyczna sąsiadów'
intro: 'Pokażmy, jak wyraz środkowy $a_n$ zależy od swoich bezpośrednich sąsiadów $a_{n-1}$ i $a_{n+1}$.'
steps:
  - label: 'Krok 1 – Zapis sąsiadów przez aₙ i r'
    eq: 'a_{n-1} = a_n - r \qquad \text{oraz} \qquad a_{n+1} = a_n + r'
    op: 'Dodajemy oba równania stronami'
    why: 'Lewy sąsiad ma składnik $-r$, a prawy $+r$. Dodanie stronami wyeliminuje nieznaną różnicę $r$.'
  - eq: 'a_{n-1} + a_{n+1} = (a_n - r) + (a_n + r)'
    op: 'Redukujemy wyrazy przeciwne $-r$ oraz $+r$'
    why: 'Składniki $-r$ i $+r$ znoszą się do zera, więc po prawej stronie zostają dwa jednakowe składniki $a_n$.'
  - eq: 'a_{n-1} + a_{n+1} = 2a_n'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy wyraz środkowy $a_n$ w jawnej postaci.'
  - eq: 'a_n = \frac{a_{n-1} + a_{n+1}}{2}'
result: 'Każdy wyraz ciągu arytmetycznego (dla $n \ge 2$) jest **średnią arytmetyczną** swoich dwóch bezpośrednich sąsiadów.'
```

To właśnie z tej własności pochodzi nazwa „ciąg arytmetyczny”. Co więcej, działa ona w obie strony: jeżeli w jakimkolwiek ciągu dla każdego $n \ge 2$ zachodzi $a_n = \frac{a_{n-1} + a_{n+1}}{2}$, to ciąg jest na pewno arytmetyczny.

## Głębokie dlaczego #3: wyprowadzenie obu wzorów na sumę Sₙ

Nie musisz uczyć się wzoru na sumę $S_n = a_1 + a_2 + \dots + a_n$ na ślepo – wyprowadzimy go dokładnie sztuczką małego Gaussa, ale w wersji, która działa zarówno dla parzystej, jak i nieparzystej liczby wyrazów $n$!

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: Suma Gaussa – ten sam ciąg od końca
caption: 'Przełącznik kładzie na słupkach ten sam ciąg w odwrotnej kolejności. Każda kolumna ma wtedy wysokość a₁ + aₙ, a wszystkie razem – dwie sumy.'
height: 460
params: { tryb: ciagi, rodzaj: arytmetyczny }
controls:
  - { id: suma, label: 'Dołóż ciąg od końca', type: toggle, value: false }
  - { id: a1, label: 'Pierwszy wyraz a₁', type: slider, min: 1, max: 10, step: 1, value: 1 }
  - { id: r, label: 'Różnica r', type: slider, min: 1, max: 5, step: 1, value: 1 }
  - { id: ile, label: 'Ile wyrazów n', type: slider, min: 2, max: 12, step: 1, value: 10 }
steps:
  - title: 1 + 2 + … + 10
    text: 'Mała wersja zadania Gaussa: dziesięć słupków o wysokościach $1, 2, \dots, 10$. Ich łączna wysokość to szukana suma $S_{10}$.'
    state: { suma: false, a1: 1, r: 1, ile: 10 }
  - title: Ten sam ciąg do góry nogami
    text: 'Na każdy słupek kładziemy ten sam ciąg od końca: na $1$ kładziemy $10$, na $2$ – $9$, i tak dalej. Każda kolumna ma wysokość $1 + 10 = 11$.'
    focus: suma
    state: { suma: true, a1: 1, r: 1, ile: 10 }
  - title: Dwie sumy w jednym prostokącie
    text: 'Dziesięć kolumn po $11$ to $110$ – ale każdą liczbę policzyliśmy dwa razy. Zatem $S_{10} = \frac{110}{2} = 55$, czyli $S_n = \frac{a_1 + a_n}{2} \cdot n$.'
    state: { suma: true, a1: 1, r: 1, ile: 10 }
  - title: Działa dla każdego ciągu arytmetycznego
    text: 'Ciąg $2, 5, 8, 11, 14, 17$: każda kolumna to $2 + 17 = 19$, więc $2S_6 = 6 \cdot 19 = 114$ i $S_6 = 57$. Wypróbuj suwakami inne ciągi.'
    state: { suma: true, a1: 2, r: 3, ile: 6 }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Słupki $a_1, a_2, \dots, a_n$ – ich łączna wysokość to suma $S_n$.'
  - id: suma
    name: Ten sam ciąg od końca
    text: 'Na $a_1$ leży $a_n$, na $a_2$ leży $a_{n-1}$… W każdej kolumnie $+r$ i $-r$ się znoszą, więc każda ma wysokość $a_1 + a_n$.'
```

```derivation
title: 'Wyprowadzenie obu wzorów na sumę Sₙ metodą Gaussa'
intro: 'Zapiszmy sumę $S_n = a_1 + a_2 + \dots + a_n$ dwa razy i sparujmy wyrazy pionowo.'
steps:
  - label: 'Krok 1 – Zapisanie sumy od przodu i od tyłu'
    text: 'Pod pierwszą sumą zapisujemy dokładnie te same składniki w odwrotnej kolejności:'
    eq: '\begin{aligned} S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n \\ S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 \end{aligned}'
    op: 'Dodajemy oba wiersze pionowo, kolumna po kolumnie'
    why: 'W pierwszej kolumnie dostajemy $a_1 + a_n$. W drugiej $a_2 = a_1 + r$ oraz $a_{n-1} = a_n - r$, więc składniki $+r$ i $-r$ znoszą się i znów wychodzi $a_1 + a_n$. Każda z $n$ pionowych par daje dokładnie $a_1 + a_n$.'
  - label: 'Krok 2 – Suma n identycznych par'
    eq: '2S_n = \underbrace{(a_1 + a_n) + (a_1 + a_n) + \dots + (a_1 + a_n)}_{n\text{ składników}}'
    op: 'Zapisujemy sumę $n$ jednakowych nawiasów jako iloczyn'
    why: 'Dodanie tej samej liczby $(a_1 + a_n)$ dokładnie $n$ razy to mnożenie przez $n$.'
  - eq: '2S_n = n \cdot (a_1 + a_n)'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Zsumowaliśmy $S_n$ dwukrotnie, więc dzielimy wynik na pół, aby dostać pojedynczą sumę $S_n$.'
  - label: 'Krok 3 – Pierwszy wzór na sumę'
    eq: 'S_n = \frac{a_1 + a_n}{2} \cdot n'
    note: 'Intuicja: bierzemy **średnią** pierwszego i ostatniego wyrazu i mnożymy ją przez liczbę wszystkich wyrazów $n$.'
    op: 'Podstawiamy wzór ogólny $a_n = a_1 + (n - 1)r$'
    why: 'Gdy w zadaniu nie znamy ostatniego wyrazu $a_n$, a znamy jedynie $a_1$, $r$ oraz $n$, zastępujemy $a_n$ wzorem ogólnym.'
  - label: 'Krok 4 – Drugi wzór na sumę'
    eq: 'S_n = \frac{a_1 + a_1 + (n - 1)r}{2} \cdot n'
    op: 'Redukujemy wyrazy podobne $a_1 + a_1$ w liczniku'
    why: 'Połączenie dwóch jednakowych wyrazów $a_1$ daje zwięzłą postać $2a_1$.'
  - eq: 'S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n'
result: 'Oba wzory na sumę $S_n$ wynikają z jednej, dwuminutowej idei parowania Gaussa!'
```

```callout
kind: zapamietaj
title: Kiedy użyć którego wzoru na sumę?
text: 'Masz dwa równoważne narzędzia – wybieraj wygodniejsze: gdy znasz pierwszy i ostatni wyraz ($a_1$ i $a_n$), użyj $S_n = \frac{a_1 + a_n}{2} \cdot n$; gdy znasz start i krok ($a_1$ i $r$), a nie masz $a_n$, użyj $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$.'
```

```callout
kind: wskazowka
title: Jak rozpoznać ciąg arytmetyczny po samym wzorze ogólnym?
text: |
  Po wymnożeniu nawiasu we wzorze $a_n = a_1 + (n - 1)r$ otrzymujemy:

  $$
  a_n = r \cdot n + (a_1 - r)
  $$

  To **wyrażenie liniowe względem zmiennej $n$** (funkcja liniowa obcięta do dziedziny $\mathbb{N}_+$)! Każdy wzór postaci $a_n = A \cdot n + B$ opisuje ciąg arytmetyczny, a jego różnicą $r$ jest od razu współczynnik $A$ stojący przy literze $n$. Na przykład w ciągu $a_n = -5n + 12$ od razu widzisz, że $r = -5$!
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Przeskok po schodach – wyznaczanie a₁, r i a₂₅'
prompt: 'W ciągu arytmetycznym trzeci wyraz wynosi $a_3 = 14$, a dziewiąty wynosi $a_9 = -4$. Wyznacz różnicę $r$, pierwszy wyraz $a_1$ oraz wyraz $a_{25}$.'
hint: 'Policz, ile kroków $r$ dzieli trzeci wyraz od dziewiątego: $a_9 - a_3 = (9 - 3)r$.'
steps:
  - label: 'Krok 1 – Wyznaczenie różnicy r'
    eq: 'a_9 - a_3 = (9 - 3)r'
    op: 'Obliczamy różnicę indeksów i podstawiamy $a_3 = 14$ oraz $a_9 = -4$'
    why: 'Między trzecim a dziewiątym wyrazem ciągu arytmetycznego znajduje się dokładnie $9 - 3 = 6$ jednakowych kroków o różnicę $r$.'
  - eq: '-4 - 14 = 6r'
    op: 'Wykonujemy odejmowanie po lewej stronie'
    why: 'Upraszczamy lewą stronę, uważając na znaki: $-4 - 14 = -18$.'
  - eq: '-18 = 6r'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Wyznaczamy pojedynczą różnicę $r$.'
  - eq: 'r = -3'
    op: 'Cofamy się o $2$ kroki z $a_3$ do $a_1$'
    why: 'Skoro $a_3 = a_1 + 2r$, to po przeniesieniu $2r$ otrzymujemy $a_1 = a_3 - 2r$.'
  - label: 'Krok 2 – Wyznaczenie pierwszego wyrazu a₁'
    eq: 'a_1 = a_3 - 2r'
    op: 'Podstawiamy $a_3 = 14$ oraz $r = -3$'
    why: 'Znamy trzeci wyraz i różnicę; pilnujemy znaku przy mnożeniu $-2 \cdot (-3)$.'
  - eq: 'a_1 = 14 - 2 \cdot (-3)'
    op: 'Obliczamy iloczyn i dodajemy'
    why: 'Iloczyn dwóch liczb ujemnych jest dodatni ($-2 \cdot (-3) = 6$), więc $14 + 6 = 20$.'
  - eq: 'a_1 = 20'
    op: 'Stosujemy wzór ogólny $a_n = a_1 + (n - 1)r$ dla $n = 25$'
    why: 'Od pierwszego do dwudziestego piątego wyrazu wykonujemy dokładnie $25 - 1 = 24$ kroki o $r$.'
  - label: 'Krok 3 – Obliczenie wyrazu a₂₅'
    eq: 'a_{25} = a_1 + 24r'
    op: 'Podstawiamy $a_1 = 20$ oraz $r = -3$'
    why: 'Wstawiamy wyznaczone wcześniej parametry ciągu.'
  - eq: 'a_{25} = 20 + 24 \cdot (-3)'
    op: 'Obliczamy iloczyn i odejmujemy'
    why: 'Mamy $24 \cdot (-3) = -72$, a następnie $20 - 72 = -52$.'
  - eq: 'a_{25} = -52'
result: 'Szukane wartości to $r = -3$, $a_1 = 20$ oraz $a_{25} = -52$.'
```

```reveal
title: 'Zadanie 2: Suma wszystkich liczb dwucyfrowych podzielnych przez 3'
prompt: 'Oblicz sumę wszystkich dodatnich liczb dwucyfrowych podzielnych przez $3$.'
hint: 'Zapisz najmniejszą ($a_1 = 12$) i największą ($a_n = 99$) taką liczbę, ustal $r = 3$, wyznacz liczbę wyrazów $n$, a na końcu użyj pierwszego wzoru Gaussa.'
steps:
  - label: 'Krok 1 – Ustalenie parametrów ciągu'
    text: 'Dodatnie liczby dwucyfrowe podzielne przez $3$ tworzą ciąg arytmetyczny $12, 15, 18, \dots, 99$:'
    eq: 'a_1 = 12, \qquad a_n = 99, \qquad r = 3'
    op: 'Podstawiamy dane do wzoru ogólnego $a_n = a_1 + (n - 1)r$'
    why: 'Zanim policzymy sumę, musimy wyznaczyć liczbę wszystkich wyrazów $n$.'
  - label: 'Krok 2 – Wyznaczenie liczby wyrazów n'
    eq: '99 = 12 + (n - 1) \cdot 3'
    op: 'Odejmujemy $12$ od obu stron równania'
    why: 'Oddzielamy składnik z niewiadomą $n$ od wyrazu wolnego $12$.'
  - eq: '87 = 3(n - 1)'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Zamiast wymnażać nawias, szybciej jest od razu podzielić $87$ przez $3$ ($87 : 3 = 29$).'
  - eq: '29 = n - 1'
    op: 'Dodajemy $1$ do obu stron'
    why: 'Liczba $29$ to liczba kroków – aby otrzymać liczbę wyrazów $n$, trzeba dodać $1$.'
  - eq: 'n = 30'
    op: 'Podstawiamy $a_1 = 12$, $a_{30} = 99$ i $n = 30$ do pierwszego wzoru Gaussa'
    why: 'Znamy pierwszy i ostatni wyraz oraz liczbę składników, więc wzór $S_n = \frac{a_1 + a_n}{2} \cdot n$ jest najwygodniejszy.'
  - label: 'Krok 3 – Obliczenie sumy S₃₀'
    eq: 'S_{30} = \frac{12 + 99}{2} \cdot 30'
    op: 'Dodajemy w liczniku i skracamy $30$ z dwójką w mianowniku'
    why: 'Skrócenie $\frac{30}{2} = 15$ pozwala uniknąć ułamków i szybko pomnożyć liczby całkowite.'
  - eq: 'S_{30} = 111 \cdot 15'
    op: 'Wykonujemy mnożenie'
    why: 'W pamięci rozbijamy na $111 \cdot 10 = 1110$ oraz $111 \cdot 5 = 555$, co po dodaniu daje $1665$.'
  - eq: 'S_{30} = 1665'
result: 'Suma wszystkich dodatnich liczb dwucyfrowych podzielnych przez $3$ wynosi **$1665$**.'
```

```reveal
title: 'Zadanie 3: Wyznaczanie liczby wyrazów n z podanej sumy'
prompt: 'Pierwszy wyraz ciągu arytmetycznego wynosi $a_1 = 4$, a jego różnica jest równa $r = 2$. Ile kolejnych początkowych wyrazów tego ciągu należy dodać, aby otrzymać sumę równą $130$?'
hint: 'Użyj drugiego wzoru na sumę $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n = 130$, otrzymasz równanie kwadratowe z niewiadomą $n$. Pamiętaj o warunku $n \in \mathbb{N}_+$!'
steps:
  - label: 'Krok 1 – Ułożenie równania na liczbę wyrazów'
    text: 'Dla $n \in \mathbb{N}_+$ podstawiamy $a_1 = 4$, $r = 2$ oraz $S_n = 130$ do drugiego wzoru na sumę:'
    eq: '\frac{2 \cdot 4 + (n - 1) \cdot 2}{2} \cdot n = 130'
    op: 'Upraszczamy licznik ułamka'
    why: 'Wymnażamy $2 \cdot 4 = 8$ oraz $(n - 1) \cdot 2 = 2n - 2$, a następnie redukujemy wyrazy wolne ($8 - 2 = 6$).'
  - eq: '\frac{2n + 6}{2} \cdot n = 130'
    op: 'Dzielimy oba składniki licznika przez $2$'
    why: 'Zarówno $2n$, jak i $6$ dzielą się przez $2$, więc ułamek upraszcza się do wyrażenia $(n + 3)$.'
  - eq: '(n + 3) \cdot n = 130'
    op: 'Wymnażamy nawias i przenosimy $130$ na lewą stronę'
    why: 'Sprowadzamy równanie kwadratowe do postaci ogólnej z zerem po prawej stronie.'
  - label: 'Krok 2 – Rozwiązanie równania kwadratowego'
    eq: 'n^2 + 3n - 130 = 0'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$'
    why: 'Dla współczynników $a = 1$, $b = 3$ i $c = -130$ wyznaczamy pierwiastki równania.'
  - eq: '\Delta = 3^2 - 4 \cdot 1 \cdot (-130) = 9 + 520 = 529'
    note: 'Stąd $\sqrt{\Delta} = 23$.'
    op: 'Wyznaczamy oba pierwiastki ze wzoru $n_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$'
    why: 'Ponieważ $\Delta > 0$, istnieją dwa rozwiązania rzeczywiste – oba sprawdzimy pod kątem warunku $n \in \mathbb{N}_+$.'
  - eq: 'n_1 = \frac{-3 - 23}{2} = -13'
    note: 'Rozwiązanie $n_1 = -13$ odrzucamy, ponieważ $n_1 \notin \mathbb{N}_+$.'
    op: 'Obliczamy drugi pierwiastek'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'n_2 = \frac{-3 + 23}{2} = 10'
    note: 'Liczba $n_2 = 10$ należy do $\mathbb{N}_+$.'
result: 'Aby otrzymać sumę równą $130$, należy dodać dokładnie **$10$ początkowych wyrazów**.'
```

## Fiszki na utrwalenie wzorów

```flashcards
title: Zestaw ratunkowy – ciąg arytmetyczny
cards:
  - { front: 'Wzór na $n$-ty wyraz ciągu arytmetycznego', back: '$a_n = a_1 + (n - 1)r$ (ze schodów: od $1.$ do $n$-tego stopnia jest $n - 1$ kroków).' }
  - { front: 'Jak szybko znaleźć różnicę $r$, znając $a_k$ i $a_n$?', back: 'Ze wzoru na przeskok: $a_n - a_k = (n - k)r$, czyli $r = \frac{a_n - a_k}{n - k}$.' }
  - { front: 'Zależność między trzema kolejnymi wyrazami $a, b, c$', back: '$b = \frac{a + c}{2}$, czyli $2b = a + c$ (środkowy wyraz to średnia arytmetyczna sąsiadów).' }
  - { front: 'Dwa wzory na sumę $S_n$', back: '$S_n = \frac{a_1 + a_n}{2} \cdot n$ oraz $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$.' }
  - { front: 'Kiedy ciąg arytmetyczny jest rosnący, malejący lub stały?', back: 'Dla $r > 0$ rosnący, dla $r < 0$ malejący, dla $r = 0$ stały.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – ciąg arytmetyczny
questions:
  - question: 'Dlaczego we wzorze na $n$-ty wyraz ciągu arytmetycznego $a_n = a_1 + (n - 1)r$ mnożymy różnicę $r$ przez $(n - 1)$, a nie przez $n$?'
    options:
      - text: 'Ponieważ zaczynamy już na pierwszym wyrazie $a_1$, więc aby dotrzeć do wyrazu o numerze $n$, wykonujemy dokładnie $n - 1$ kroków o $r$.'
        correct: true
      - text: 'Ponieważ pierwszy wyraz $a_1$ jest zawsze równy zero.'
        feedback: 'Pierwszy wyraz $a_1$ może być dowolną liczbą rzeczywistą, na przykład $a_1 = 20$ lub $a_1 = -7$.'
      - text: 'Ponieważ ciąg arytmetyczny ma o jeden wyraz mniej niż liczba $n$.'
        feedback: 'Do $n$-tego wyrazu jest dokładnie $n$ wyrazów, ale między $n$ kolejnymi słupkami jest zawsze $n - 1$ odstępów!'
    explanation: 'Wyraz $a_1$ stanowi punkt startowy (zero kroków: $a_1 + 0 \cdot r$). Każdy kolejny numer dodaje jeden krok $r$, więc dla numeru $n$ mamy dokładnie $n - 1$ kroków.'
  - question: 'W ciągu arytmetycznym piąty wyraz wynosi $a_5 = 17$, a ósmy wyraz wynosi $a_8 = 26$. Ile wynosi pierwszy wyraz $a_1$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź liczbę kroków od $a_1$ do $a_5$: to $4$ kroki (nie $5$!). Dla $r = 3$ mamy $a_1 = 17 - 12$, czyli $5$.'
      - text: '$8$'
        feedback: 'W ciągu $8, 11, 14, 17, 20$ wyraz $17$ byłby czwarty, a nie piąty.'
      - text: '$3$'
        feedback: 'Liczba $3$ to różnica ciągu ($r = 3$), a pytanie dotyczy pierwszego wyrazu $a_1$.'
    explanation: |
      Między $a_5$ a $a_8$ są dokładnie $3$ kroki:

      $$
      3r = 26 - 17
      $$

      $$
      3r = 9
      $$

      $$
      r = 3
      $$

      Cofamy się o $4$ kroki z wyrazu $a_5$ do $a_1$:

      $$
      a_1 = 17 - 4 \cdot 3 = 5
      $$
  - question: 'Oblicz sumę pierwszych $20$ wyrazów ciągu arytmetycznego, w którym $a_1 = 3$ oraz $a_{20} = 41$.'
    options:
      - text: '$440$'
        correct: true
      - text: '$880$'
        feedback: 'Nie zapomnij podzielić przez $2$! Suma $a_1 + a_{20} = 44$ pojawia się w $10$ parach (nie w $20$), co daje $440$.'
      - text: '$410$'
        feedback: 'Sprawdź sumę w liczniku: $3 + 41 = 44$, połowa z $44$ to $22$, skąd $22 \cdot 20 = 440$.'
      - text: '$220$'
        feedback: 'Średnia wyrazów wynosi $\frac{3 + 41}{2} = 22$, a wyrazów jest $20$, więc $22 \cdot 20 = 440$.'
    explanation: |
      Korzystamy z pierwszego wzoru Gaussa na sumę ciągu arytmetycznego:

      $$
      S_{20} = \frac{3 + 41}{2} \cdot 20
      $$

      $$
      S_{20} = 22 \cdot 20 = 440
      $$
  - question: 'Liczby $7$, $x$, $23$ są trzema kolejnymi wyrazami ciągu arytmetycznego. Ile wynosi $x$?'
    options:
      - text: '$15$'
        correct: true
      - text: '$16$'
        feedback: 'Sprawdź różnice dla $16$: $16 - 7 = 9$, a $23 - 16 = 7$ – kroki są nierówne!'
      - text: '$30$'
        feedback: 'Liczba $30 = 7 + 23$ to suma sąsiadów, czyli $2x$. Trzeba jeszcze podzielić przez $2$.'
      - text: '$8$'
        feedback: 'Liczba $8$ to różnica ciągu ($r = 8$), a szukamy środkowego wyrazu: $7 + 8 = 15$.'
    explanation: |
      Wyraz środkowy jest średnią arytmetyczną swoich sąsiadów:

      $$
      x = \frac{7 + 23}{2}
      $$

      $$
      x = \frac{30}{2} = 15
      $$
```

## Podsumowanie

- W **ciągu arytmetycznym** każdy kolejny wyraz powstaje przez dodanie stałej różnicy $r$ ($a_{n+1} - a_n = r$), a jego wzór ogólny ma postać $a_n = a_1 + (n - 1)r$ (czyli jest funkcją liniową zmiennej $n$).
- Czynnik $(n - 1)$ wynika z liczby kroków na schodach: startując od $a_1$, do $n$-tego wyrazu wykonujemy $n - 1$ skoków o $r$; między dowolnymi wyrazami zachodzi $a_n - a_k = (n - k)r$.
- Każdy wyraz (od drugiego) jest **średnią arytmetyczną** swoich sąsiadów: $a_n = \frac{a_{n-1} + a_{n+1}}{2}$.
- Dzięki metodzie parowania Gaussa sumę $n$ początkowych wyrazów obliczamy wzorem $S_n = \frac{a_1 + a_n}{2} \cdot n$ lub równoważnym $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$.
- Znak różnicy $r$ natychmiast określa monotoniczność ciągu: $r > 0$ oznacza ciąg rosnący, $r < 0$ malejący, a $r = 0$ stały.
