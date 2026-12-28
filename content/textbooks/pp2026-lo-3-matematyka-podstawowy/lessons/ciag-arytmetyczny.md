---
title: "Ciąg arytmetyczny: stały krok r, wzór na n-ty wyraz i sprytna sztuczka Gaussa na sumę"
requirements: ["VI.4", "VI.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz intuicyjnie, skąd bierze się czynnik $(n - 1)$ we wzorze $a_n = a_1 + (n - 1)r$,'
  - 'zastosujesz własność średniej arytmetycznej sąsiadów $a_n = \frac{a_{n-1} + a_{n+1}}{2}$,'
  - 'wyprowadzisz metodą parowania Gaussa oba wzory na sumę $S_n$ początkowych wyrazów ciągu arytmetycznego,'
  - 'wyznaczysz brakujące elementy ciągu ($a_1$, $r$, $n$ lub $S_n$) na podstawie podanych informacji.'
keywords: [ciąg arytmetyczny, różnica ciągu, wzór ogólny, suma ciągu arytmetycznego, metoda Gaussa, średnia arytmetyczna, wyraz środkowy]
---

## Stały krok w codziennym świecie – czym jest ciąg arytmetyczny?

Z sytuacją stałego przyrostu lub ubytku spotykasz się bardzo często w życiu, technice i fizyce. Co tydzień odkładasz do skarbonki dokładnie $20\text{ zł}$, każdy kolejny rząd w amfiteatrze ma o $4$ fotele więcej od poprzedniego, a samochód ruszający ze stałym przyspieszeniem w każdej sekundzie zyskuje tę samą prędkość.

W każdej z tych sytuacji kolejne liczby tworzą uporządkowaną listę, w której między sąsiadami panuje jedna prosta reguła: **w każdym kroku dodajemy tę samą stałą liczbę**. Zrozumienie tego mechanizmu odblokowuje dwie potężne umiejętności – pozwala błyskawicznie wyznaczyć dowolny daleki element listy (nawet tysięczny) bez wypisywania wcześniejszych oraz zsumować setki takich liczb jednym krótkim rachunkiem.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy ciągów i równań
prompt: Wybierz kartę, aby odświeżyć pojęcia, z których skorzystamy w tej lekcji.
tabs:
  - label: Ciąg i wzór ogólny
    text: 'Ciąg liczbowy to ponumerowana lista liczb, w której numerem wyrazu może być wyłącznie dodatnia liczba naturalna $n \in \mathbb{N}_+$. Wzór ogólny pozwala obliczyć $n$-ty wyraz wprost z jego numeru.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-liczbowy-i-wzor-ogolny
    linkLabel: Wróć do ciągów i wzoru ogólnego
  - label: Średnia arytmetyczna
    text: 'Średnia arytmetyczna dwóch liczb $a$ i $c$ to połowa ich sumy: $\frac{a + c}{2}$. Na osi liczbowej leży dokładnie w połowie drogi między nimi.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-11
    linkLabel: Wróć do średniej arytmetycznej
  - label: Równania liniowe i kwadratowe
    text: 'Przy szukaniu liczby wyrazów z podanej sumy pojawią się równania liniowe oraz kwadratowe rozwiązywane wyróżnikiem $\Delta = b^2 - 4ac$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań liniowych i kwadratowych
```

## Głębokie dlaczego #1: schody i słynne (n − 1) kroków

Ciąg nazywamy **arytmetycznym**, gdy każdy kolejny **wyraz ciągu** (czyli każda kolejna liczba na ponumerowanej liście, począwszy od drugiej) powstaje przez dodanie do poprzedniego wyrazu tej samej stałej liczby $r$. Tę stałą liczbę $r$ nazywamy **różnicą ciągu** – mimo słowa „różnica” może ona być dodatnia, ujemna albo równa zero (nie musi być liczbą dodatnią):

$$
a_{n+1} = a_n + r \qquad \text{czyli} \qquad a_{n+1} - a_n = r
$$

**Monotoniczność** ciągu (czyli kierunek zmian jego kolejnych wyrazów) widać w ciągu arytmetycznym natychmiast po znaku różnicy $r$:
- gdy $r > 0$ – ciąg jest **rosnący** (kolejne wyrazy są coraz większe, jak wchodzenie po schodach w górę),
- gdy $r < 0$ – ciąg jest **malejący** (kolejne wyrazy są coraz mniejsze, jak schodzenie po schodach w dół),
- gdy $r = 0$ – ciąg jest **stały** (wszystkie wyrazy są równe).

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
title: 'Przykład – Szybki przeskok po schodach'
intro: 'W ciągu arytmetycznym $a_4 = 11$ oraz $a_{10} = 29$. Szukamy różnicy $r$ i pierwszego wyrazu $a_1$.'
idea: 'Ciąg arytmetyczny to schody o stałej wysokości stopnia $r$: z wyrazu $a_k$ do wyrazu $a_n$ prowadzi $n - k$ jednakowych kroków, więc $a_n - a_k = (n - k)r$. Najpierw liczymy kroki między $a_4$ a $a_{10}$, potem schodzimy z $a_4$ do $a_1$.'
parts:
  - label: 'Różnica $r$'
    task: 'a_{10} - a_4 = (10 - 4)r'
    steps:
      - eq: 'a_{10} - a_4 = (10 - 4)r'
        op: 'Podstawiamy $a_{10} = 29$ i $a_4 = 11$'
        why: 'Od $4.$ do $10.$ stopnia jest dokładnie $10 - 4 = 6$ jednakowych kroków, a każdy podnosi o $r$ – razem o $6r$.'
      - eq: '29 - 11 = 6r'
        op: 'Odejmujemy po lewej stronie'
      - eq: '18 = 6r'
        op: 'Dzielimy obie strony przez $6$'
        why: 'Sześć jednakowych kroków to razem $18$, więc jeden krok to szósta część tej wysokości.'
    final: 'r = 3'
  - label: 'Pierwszy wyraz $a_1$'
    steps:
      - eq: 'a_4 = a_1 + 3r'
        op: 'Odejmujemy $3r$ od obu stron'
        why: 'Z $a_1$ do $a_4$ prowadzą $4 - 1 = 3$ kroki w górę. Żeby zejść z $a_4$ na $a_1$, cofamy te trzy kroki.'
      - eq: 'a_1 = a_4 - 3r'
        op: 'Podstawiamy $a_4 = 11$ oraz $r = 3$'
      - eq: 'a_1 = 11 - 3 \cdot 3'
        op: 'Najpierw mnożenie: $3 \cdot 3 = 9$, potem $11 - 9$'
    final: 'a_1 = 2'
result: 'Szukany ciąg arytmetyczny ma różnicę $r = 3$ oraz pierwszy wyraz $a_1 = 2$: $2, 5, 8, 11, \dots$ Sprawdzenie: $a_{10} = 2 + 9 \cdot 3 = 29$ – zgadza się.'
```

## Głębokie dlaczego #2: skąd wzięła się nazwa „ciąg arytmetyczny”?

Weź dowolne trzy kolejne wyrazy ciągu arytmetycznego: $a_{n-1}$, $a_n$, $a_{n+1}$ (dla $n \ge 2$). Lewy sąsiad leży dokładnie o krok $r$ niżej od środka, a prawy sąsiad – dokładnie o krok $r$ wyżej. Przypomnijmy, że **średnia arytmetyczna** dwóch liczb to połowa ich sumy, czyli liczba leżąca dokładnie w połowie drogi między nimi na osi liczbowej.

```derivation
title: 'Wyprowadzenie – Średnia arytmetyczna sąsiadów'
task: 'a_n = \frac{a_{n-1} + a_{n+1}}{2}'
idea: 'Lewy sąsiad leży o jeden krok $r$ niżej od wyrazu $a_n$, a prawy – o krok wyżej. Dodajemy oba zapisy: $-r$ i $+r$ się zniosą i zostanie zależność, w której $r$ już nie ma.'
steps:
  - eq: 'a_{n-1} = a_n - r \qquad \text{oraz} \qquad a_{n+1} = a_n + r'
    op: 'Dodajemy oba równania stronami'
    why: 'Gdy do równych liczb dodamy równe liczby, sumy też są równe: z $A = B$ i $C = D$ wynika $A + C = B + D$. Wybieramy dodawanie, bo $-r$ i $+r$ się zniosą.'
  - eq: 'a_{n-1} + a_{n+1} = (a_n - r) + (a_n + r)'
    op: 'Redukujemy wyrazy przeciwne $-r$ oraz $+r$'
    why: 'Liczby przeciwne dają w sumie zero, więc po prawej stronie zostają dwa jednakowe składniki $a_n$.'
  - eq: 'a_{n-1} + a_{n+1} = 2a_n'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dwa jednakowe wyrazy $a_n$ dają razem sumę sąsiadów, więc jeden to połowa tej sumy – a połowa sumy dwóch liczb to ich średnia arytmetyczna.'
final: 'a_n = \frac{a_{n-1} + a_{n+1}}{2}'
result: 'Każdy wyraz ciągu arytmetycznego (dla $n \ge 2$) jest **średnią arytmetyczną** swoich dwóch bezpośrednich sąsiadów.'
```

To właśnie z tej własności pochodzi nazwa „ciąg arytmetyczny”. Co więcej, działa ona w obie strony: jeżeli w jakimkolwiek ciągu dla każdego $n \ge 2$ zachodzi $a_n = \frac{a_{n-1} + a_{n+1}}{2}$, to ciąg jest na pewno arytmetyczny.

## Głębokie dlaczego #3: suma początkowych wyrazów Sₙ i sztuczka Gaussa

W zadaniach praktycznych często nie pytamy o pojedynczy wyraz $a_n$ (na przykład wysokość dziesiątej wpłaty), lecz o łączną **sumę $n$ początkowych wyrazów** ciągu. Oznaczamy ją symbolem $S_n = a_1 + a_2 + \dots + a_n$ – pamiętaj, że $S_n$ to wynik dodania wszystkich wyrazów od pierwszego aż do $n$-tego, a nie pojedynczy $n$-ty wyraz!

Jak obliczyć taką sumę bez mozolnego dodawania liczb po kolei? Odpowiedź kryje słynna historia z końca XVIII wieku. Nauczyciel w niemieckim Brunszwiku polecił klasie dodać wszystkie liczby naturalne od $1$ do $100$:

$$
1 + 2 + 3 + \dots + 98 + 99 + 100
$$

Młody Carl Friedrich Gauss podał wynik **$5050$** w kilkanaście sekund. Zamiast dodawać liczby po kolei, połączył **pierwszą liczbę z ostatnią**, **drugą z przedostatnią** i tak dalej – każda para dała dokładnie $101$:

```text
   1  +  2  +  3  + ... +  50
   |     |     |           |
  100 + 99  + 98  + ... +  51
  ---   ---   ---         ---
  101   101   101         101    <-- razem 50 par po 101!
```

Ze $100$ liczb powstało dokładnie $50$ par po $101$, więc suma wyniosła $50 \cdot 101 = 5050$. Teraz wyprowadzimy tę samą metodą uniwersalny wzór na $S_n$, który działa dla każdego ciągu arytmetycznego – zarówno dla parzystej, jak i nieparzystej liczby wyrazów $n$.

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
title: 'Wyprowadzenie obu wzorów na sumę metodą Gaussa'
task: 'S_n = a_1 + a_2 + \dots + a_n'
idea: 'Pomysł małego Gaussa: tę samą sumę zapisujemy dwa razy – od przodu i od tyłu – i dodajemy pionowo. Każda para daje tyle samo, bo gdy jeden składnik rośnie o $r$, drugi maleje o $r$. Drugi wzór dostaniemy, wstawiając do pierwszego wzór na $a_n$.'
steps:
  - text: 'Pod pierwszą sumą zapisujemy dokładnie te same składniki w odwrotnej kolejności:'
    eq: '\begin{aligned} S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n \\ S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 \end{aligned}'
    op: 'Dodajemy oba wiersze pionowo, kolumna po kolumnie'
    why: 'W pierwszej kolumnie dostajemy $a_1 + a_n$. W drugiej $a_2 = a_1 + r$ oraz $a_{n-1} = a_n - r$, więc składniki $+r$ i $-r$ znoszą się i znów wychodzi $a_1 + a_n$. Każda z $n$ pionowych par daje dokładnie $a_1 + a_n$.'
  - eq: '2S_n = \underbrace{(a_1 + a_n) + (a_1 + a_n) + \dots + (a_1 + a_n)}_{n\text{ składników}}'
    op: 'Zapisujemy sumę $n$ jednakowych nawiasów jako iloczyn'
    why: 'Dodanie tej samej liczby $n$ razy to mnożenie przez $n$ – jak $5 + 5 + 5 = 3 \cdot 5$.'
  - eq: '2S_n = n \cdot (a_1 + a_n)'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Po lewej stoi suma policzona dwa razy – każdy wyraz ciągu wystąpił raz w górnym i raz w dolnym wierszu. Pojedyncza suma to połowa.'
  - label: 'Pierwszy wzór'
    eq: 'S_n = \frac{a_1 + a_n}{2} \cdot n'
    note: 'Intuicja: bierzemy **średnią** pierwszego i ostatniego wyrazu i mnożymy ją przez liczbę wszystkich wyrazów $n$.'
    op: 'Podstawiamy wzór ogólny $a_n = a_1 + (n - 1)r$'
    why: 'Gdy nie znamy ostatniego wyrazu $a_n$, a znamy $a_1$, $r$ oraz $n$, zastępujemy $a_n$ wzorem na $n$-ty wyraz: z $a_1$ do $a_n$ prowadzi $n - 1$ kroków po $r$.'
  - eq: 'S_n = \frac{a_1 + a_1 + (n - 1)r}{2} \cdot n'
    op: 'Redukujemy wyrazy podobne: $a_1 + a_1 = 2a_1$'
final: 'S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n'
result: 'Oba wzory na sumę $S_n$ wynikają z jednej, dwuminutowej idei parowania Gaussa!'
```

```callout
kind: zapamietaj
title: Kiedy użyć którego wzoru na sumę?
text: 'Masz dwa równoważne narzędzia – wybieraj wygodniejsze. Gdy znasz pierwszy i ostatni wyraz ($a_1$ i $a_n$), użyj $S_n = \frac{a_1 + a_n}{2} \cdot n$. Gdy znasz start i różnicę ($a_1$ i $r$), a nie masz $a_n$, użyj $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$.'
```

```callout
kind: wskazowka
title: Jak rozpoznać ciąg arytmetyczny po samym wzorze ogólnym?
text: |
  Po wymnożeniu nawiasu we wzorze $a_n = a_1 + (n - 1)r$ otrzymujemy:

  $$
  a_n = r \cdot n + (a_1 - r)
  $$

  To **wyrażenie liniowe względem zmiennej $n$**, czyli wyrażenie pierwszego stopnia, w którym $n$ nie występuje w kwadracie ani w mianowniku. Każdy wzór postaci $a_n = A \cdot n + B$ opisuje ciąg arytmetyczny, a jego różnicą $r$ jest od razu współczynnik $A$ stojący przy literze $n$. Na przykład w ciągu $a_n = -5n + 12$ od razu widzisz, że $r = -5$!
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Przeskok po schodach – wyznaczanie a₁, r i a₂₅'
prompt: 'W ciągu arytmetycznym trzeci wyraz wynosi $a_3 = 14$, a dziewiąty wynosi $a_9 = -4$. Wyznacz różnicę $r$, pierwszy wyraz $a_1$ oraz wyraz $a_{25}$.'
hint: 'Policz, ile kroków $r$ dzieli trzeci wyraz od dziewiątego: $a_9 - a_3 = (9 - 3)r$.'
idea: 'Ciąg arytmetyczny to schody o stałym kroku $r$: między $a_k$ a $a_n$ jest $n - k$ kroków, więc $a_n - a_k = (n - k)r$. Tu wyrazy maleją, więc krok wyjdzie ujemny – schody prowadzą w dół.'
parts:
  - label: 'Różnica $r$'
    task: 'a_9 - a_3 = (9 - 3)r'
    steps:
      - eq: 'a_9 - a_3 = (9 - 3)r'
        op: 'Podstawiamy $a_9 = -4$ i $a_3 = 14$'
        why: 'Między trzecim a dziewiątym wyrazem jest dokładnie $9 - 3 = 6$ jednakowych kroków o różnicę $r$.'
      - eq: '-4 - 14 = 6r'
        op: 'Odejmujemy po lewej stronie'
        why: 'Od $-4$ przesuwamy się na osi o $14$ w lewo: $-4 - 14 = -18$.'
      - eq: '-18 = 6r'
        op: 'Dzielimy obie strony przez $6$'
        why: 'Sześć jednakowych kroków to razem $-18$, więc jeden krok to szósta część: $-18 : 6 = -3$. Minus oznacza krok w dół.'
    final: 'r = -3'
  - label: 'Pierwszy wyraz $a_1$'
    steps:
      - eq: 'a_3 = a_1 + 2r'
        op: 'Odejmujemy $2r$ od obu stron'
        why: 'Z $a_1$ do $a_3$ prowadzą $2$ kroki. Żeby wrócić na $a_1$, cofamy je.'
      - eq: 'a_1 = a_3 - 2r'
        op: 'Podstawiamy $a_3 = 14$ oraz $r = -3$'
      - eq: 'a_1 = 14 - 2 \cdot (-3)'
        op: 'Liczymy: $2 \cdot (-3) = -6$, a $14 - (-6) = 14 + 6$'
        why: 'Odjęcie liczby ujemnej to dodanie. Sens: schody prowadzą w dół, więc cofając się do $a_1$, idziemy w górę – $a_1$ musi być większe od $a_3$.'
    final: 'a_1 = 20'
  - label: 'Wyraz $a_{25}$'
    steps:
      - text: 'Od $a_1$ do $a_{25}$ prowadzi $25 - 1 = 24$ kroki:'
        eq: 'a_{25} = a_1 + 24r'
        op: 'Podstawiamy $a_1 = 20$ oraz $r = -3$'
      - eq: 'a_{25} = 20 + 24 \cdot (-3) = 20 - 72'
        op: 'Odejmujemy'
        why: '$24$ kroki po $3$ w dół to razem $72$ w dół. Z wysokości $20$ schodzimy poniżej zera.'
    final: 'a_{25} = -52'
```

```reveal
title: 'Zadanie 2: Suma wszystkich liczb dwucyfrowych podzielnych przez 3'
prompt: 'Oblicz sumę wszystkich dodatnich liczb dwucyfrowych podzielnych przez $3$.'
hint: 'Zapisz najmniejszą ($a_1 = 12$) i największą ($a_n = 99$) taką liczbę, ustal $r = 3$, wyznacz liczbę wyrazów $n$, a na końcu użyj pierwszego wzoru Gaussa.'
idea: 'Liczby $12, 15, 18, \dots, 99$ rosną co $3$ – to ciąg arytmetyczny. Do wzoru Gaussa $S_n = \frac{a_1 + a_n}{2} \cdot n$ brakuje liczby wyrazów $n$: wyznaczymy ją ze wzoru na $n$-ty wyraz.'
parts:
  - label: 'Ile jest takich liczb?'
    steps:
      - text: 'Najmniejsza taka liczba to $12$, największa $99$, krok $3$:'
        eq: 'a_n = a_1 + (n - 1)r'
        op: 'Podstawiamy $a_n = 99$, $a_1 = 12$, $r = 3$'
        why: 'Z $a_1$ do $a_n$ prowadzi $n - 1$ kroków po $r$. Niewiadomą jest tu liczba wyrazów $n$.'
      - eq: '99 = 12 + (n - 1) \cdot 3'
        op: 'Odejmujemy $12$ od obu stron'
      - eq: '87 = 3(n - 1)'
        op: 'Dzielimy obie strony przez $3$'
        why: 'Nie wymnażamy nawiasu: $87 : 3 = 29$, więc od razu dostajemy liczbę kroków $n - 1$.'
      - eq: '29 = n - 1'
        op: 'Dodajemy $1$ do obu stron'
        why: '$29$ to liczba kroków, a wyrazów jest o jeden więcej – jak w płocie: między $30$ słupkami jest $29$ przęseł.'
    final: 'n = 30'
  - label: 'Suma'
    task: 'S_{30} = \frac{a_1 + a_{30}}{2} \cdot 30'
    steps:
      - text: 'Znamy pierwszy i ostatni wyraz, więc bierzemy pierwszy wzór Gaussa:'
        eq: 'S_{30} = \frac{12 + 99}{2} \cdot 30'
        op: 'Dodajemy w liczniku i skracamy $30$ z dwójką w mianowniku'
        why: 'Skrócenie $\frac{30}{2} = 15$ przed mnożeniem pozwala uniknąć ułamków.'
      - eq: 'S_{30} = 111 \cdot 15'
        op: 'Mnożymy: $111 \cdot 10 + 111 \cdot 5 = 1110 + 555$'
        why: 'Rozdzielność mnożenia: $15 = 10 + 5$, więc mnożymy osobno przez $10$ i przez $5$, a wyniki dodajemy.'
    final: 'S_{30} = 1665'
result: 'Suma wszystkich dodatnich liczb dwucyfrowych podzielnych przez $3$ wynosi **$1665$**.'
```

```reveal
title: 'Zadanie 3: Wyznaczanie liczby wyrazów n z podanej sumy'
prompt: 'Pierwszy wyraz ciągu arytmetycznego wynosi $a_1 = 4$, a jego różnica jest równa $r = 2$. Ile kolejnych początkowych wyrazów tego ciągu należy dodać, aby otrzymać sumę równą $130$?'
hint: 'Użyj drugiego wzoru na sumę $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n = 130$, otrzymasz równanie kwadratowe z niewiadomą $n$. Pamiętaj o warunku $n \in \mathbb{N}_+$!'
idea: 'Niewiadomą jest liczba wyrazów $n$. Ostatniego wyrazu nie znamy, więc bierzemy drugi wzór na sumę – wyjdzie równanie kwadratowe. Rozwiązanie musi być dodatnią liczbą naturalną, bo to liczba dodawanych wyrazów.'
steps:
  - text: 'Podstawiamy $a_1 = 4$, $r = 2$ oraz $S_n = 130$ do wzoru $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$:'
    eq: '\frac{2 \cdot 4 + (n - 1) \cdot 2}{2} \cdot n = 130'
    op: 'Upraszczamy licznik'
    why: '$2 \cdot 4 = 8$, a $(n - 1) \cdot 2 = 2n - 2$ – dwójka mnoży oba składniki nawiasu. Razem $8 + 2n - 2 = 2n + 6$.'
  - eq: '\frac{2n + 6}{2} \cdot n = 130'
    op: 'Dzielimy oba składniki licznika przez $2$'
    why: 'Dzieląc sumę, dzielimy każdy jej składnik: $\frac{2n}{2} + \frac{6}{2} = n + 3$.'
  - eq: '(n + 3) \cdot n = 130'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność mnożenia: $n$ mnoży oba składniki nawiasu – $n \cdot n + 3 \cdot n = n^2 + 3n$.'
  - eq: 'n^2 + 3n = 130'
    op: 'Odejmujemy $130$ od obu stron'
    why: 'Po prawej ma zostać $0$ – tylko taką postać $an^2 + bn + c = 0$ rozwiązujemy wyróżnikiem.'
  - label: 'Równanie kwadratowe'
    eq: 'n^2 + 3n - 130 = 0'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = 3$, $c = -130$'
    why: 'Wyróżnik $\Delta = b^2 - 4ac$ mówi, ile rozwiązań ma równanie kwadratowe: dla $\Delta > 0$ dwa, dla $\Delta = 0$ jedno, dla $\Delta < 0$ żadnego.'
  - eq: '\Delta = 3^2 - 4 \cdot 1 \cdot (-130) = 9 + 520 = 529'
    op: 'Pierwiastki ze wzoru $n_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, $\sqrt{\Delta} = 23$'
    why: '$23^2 = 529$. Ponieważ $\Delta > 0$, są dwa rozwiązania – sprawdzimy, które jest dodatnią liczbą naturalną.'
  - eq: 'n_1 = \frac{-3 - 23}{2} = -13, \qquad n_2 = \frac{-3 + 23}{2} = 10'
    op: 'Odrzucamy $n_1 = -13$'
    why: 'Liczba dodawanych wyrazów musi należeć do $\mathbb{N}_+$ – nie da się dodać „minus trzynastu” wyrazów.'
final: 'n = 10'
result: 'Aby otrzymać sumę równą $130$, należy dodać dokładnie **$10$ początkowych wyrazów**. Sprawdzenie: $S_{10} = \frac{2 \cdot 4 + 9 \cdot 2}{2} \cdot 10 = 13 \cdot 10 = 130$.'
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
