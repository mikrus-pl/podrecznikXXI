---
title: "Dodawanie, odejmowanie i mnożenie wielomianów jednej i wielu zmiennych"
requirements: ["II.3"]
minutes: 45
status: szkic
goals:
  - rozpoznasz, które wyrażenia są wielomianami, a które nimi nie są, i wyjaśnisz dlaczego,
  - wyznaczysz stopień wielomianu jednej i wielu zmiennych oraz przewidzisz, jak zmienia się stopień przy dodawaniu i mnożeniu,
  - bezbłędnie dodasz i odejmiesz wielomiany, omijając pułapkę minusa przed nawiasem,
  - pomnożysz wielomiany jednej i wielu zmiennych metodą prostokąta (tabelki mnożenia) bez gubienia wyrazów,
  - sprawdzisz wynik przekształcenia szybkim testem liczbowym.
keywords: [wielomian, jednomian, stopień wielomianu, wyrazy podobne, wielomian wielu zmiennych, metoda prostokąta, redukcja wyrazów podobnych]
---

## Skąd się biorą wielomiany i co kryje liczba 4507?

Gdy projektujesz opakowanie z kartonu o nieznanych jeszcze wymiarach, jego objętość wyrażasz wzorem z literą. Gdy ekran wyświetla gładką czcionkę albo krzywą w grze 3D, procesor również oblicza wartości takich wzorów. Wszystkie one opierają się wyłącznie na trzech podstawowych działaniach: dodawaniu, odejmowaniu i mnożeniu.

Takie wyrażenia nazywamy **wielomianami**. Ich znajomość otwiera drogę do opisywania pól, objętości, ruchu ciał i wykresów funkcji, a także do rozwiązywania równań wyższych stopni.

```recap
title: Zanim zaczniesz – szybkie przypomnienie
prompt: Jeśli chcesz odświeżyć podstawy przekształceń algebraicznych, prawa potęg albo reguły opuszczania nawiasów, otwórz odpowiednią zakładkę.
tabs:
  - label: Wyrażenia algebraiczne
    text: 'Wyrażenie algebraiczne łączy liczby i litery (zmienne) za pomocą działań. Wyrazy z tą samą częścią literową można łączyć, dodając ich współczynniki liczbowe.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyrażeń algebraicznych (klasa I)
  - label: Potęgi i wykładniki
    text: 'Przy mnożeniu potęg o tej samej podstawie dodajemy wykładniki: $x^m \cdot x^n = x^{m + n}$. Dla dowolnej niezerowej liczby $x$ przyjmujemy także $x^0 = 1$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków (klasa I)
  - label: Nawiasy i znaki
    text: 'Znak minus przed nawiasem oznacza mnożenie całego nawiasu przez $-1$, czyli zmianę znaku każdego wyrazu w środku. Mnożenie sumy przez liczbę wymaga pomnożenia każdego składnika.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do nawiasów i kolejności działań (klasa I)
```

Aby poczuć budowę wielomianu, spójrz na zwykłą liczbę $4507$. W systemie dziesiętnym każda jej cyfra stoi przy kolejnej potędze dziesiątki:

$$
4507 = 4 \cdot 10^3 + 5 \cdot 10^2 + 0 \cdot 10^1 + 7 \cdot 10^0
$$

Zrób teraz jeden krok: zamiast stałej liczby $10$ wstaw **zmienną** $x$, czyli literę, pod którą możesz podstawić dowolną liczbę rzeczywistą:

$$
W(x) = 4x^3 + 5x^2 + 0x + 7
$$

Liczby stojące przed potęgami zmiennej ($4$, $5$, $0$ oraz $7$) nazywamy **współczynnikami**. Wyraz $0x$ ma wartość $0$, więc możemy go pominąć i zapisać wyrażenie krócej:

$$
W(x) = 4x^3 + 5x^2 + 7
$$

Właśnie powstał **wielomian** – uogólniony zapis liczby, w którym zamiast bazy $10$ stoi dowolna zmienna $x$. W odróżnieniu od zapisu dziesiętnego współczynnikami nie muszą być same cyfry od $0$ do $9$: mogą to być dowolne liczby rzeczywiste, w tym ujemne, ułamkowe lub z pierwiastkami.

## Czym naprawdę jest wielomian? Warunek na wykładniki

Zanim zaczniemy wykonywać działania, ustalmy dokładnie, które wyrażenia są wielomianami, a które nimi nie są.

Podstawową cegiełką wielomianu jest **jednomian** – pojedynczy iloczyn liczby (zwanej **współczynnikiem**) i jednej lub kilku zmiennych podniesionych wyłącznie do **potęg naturalnych** ($0, 1, 2, 3, \dots$). Przykłady jednomianów to $5x^3$, $-2x$, $\frac{1}{3}x^2y^4$, a także sama liczba $7$, którą można zapisać jako $7x^0$.

**Wielomian** to skończona suma jednomianów (pamiętając, że odejmowanie, np. $-2x$, to dodanie jednomianu o ujemnym współczynniku). Wyraz pozbawiony zmiennej, czyli stojący przy $x^0$, nazywamy **wyrazem wolnym**.

### Dlaczego 1/x ani √x nie są wielomianami?

Zamiast zapamiętywać listę zakazów, zapiszmy te wyrażenia w postaci potęg zmiennej $x$:

- $\frac{1}{x} = x^{-1}$ – wykładnik wynosi $-1$, więc nie jest liczbą naturalną. Ponadto dla $x = 0$ nie da się obliczyć wartości tego wyrażenia, bo dzielenie przez zero jest zakazane. Do prawdziwego wielomianu możesz wstawić dowolną liczbę rzeczywistą i zawsze otrzymasz wynik.
- $\sqrt{x} = x^{\frac{1}{2}}$ – wykładnik jest ułamkiem, a nie liczbą naturalną. Dodatkowo w zbiorze liczb rzeczywistych nie da się obliczyć pierwiastka kwadratowego z liczby ujemnej, np. $\sqrt{-4}$.
- $2^x$ – tutaj zmienna $x$ stoi w wykładniku potęgi, a nie w podstawie. Takie wyrażenie tworzy **funkcję wykładniczą**, a nie wielomian.

A co z wyrażeniem $\frac{1}{2}x^3 - \sqrt{5}\,x + \pi$? Ułamek $\frac{1}{2}$ i pierwiastek $\sqrt{5}$ dotyczą wyłącznie **współczynników liczbowych**, a nie zmiennej $x$. Wykładniki przy zmiennej $x$ wynoszą $3$, $1$ oraz $0$ – są liczbami naturalnymi, więc to poprawny wielomian.

| wyrażenie | czy to wielomian? | dlaczego? |
|---|---|---|
| $3x^4 - \frac{1}{5}x^2 + \sqrt{2}$ | **TAK** | wykładniki przy $x$ to $4, 2, 0$ (całkowite nieujemne); ułamek i pierwiastek stoją tylko przy liczbach |
| $4x^2y - 7xy^3 + 9$ | **TAK** | wielomian **dwóch zmiennych** ($x$ i $y$); wszystkie wykładniki przy zmiennych są naturalne |
| $\frac{3}{x} + x^2$ | **NIE** | $\frac{3}{x} = 3x^{-1}$, wykładnik $-1$ jest ujemny (zmienna w mianowniku) |
| $x^2 + 5\sqrt{x} - 1$ | **NIE** | $\sqrt{x} = x^{\frac{1}{2}}$, wykładnik jest ułamkiem (zmienna pod pierwiastkiem) |
| $\frac{x^3 - 2x}{4}$ | **TAK** | to dokładnie $\frac{1}{4}x^3 - \frac{1}{2}x$; dzielenie przez **stałą** liczbę $4$ jest dozwolone |

```callout
kind: definicja
title: Wielomian jednej zmiennej i jego budowa
text: |
  **Wielomianem jednej zmiennej $x$** nazywamy wyrażenie, które po uporządkowaniu ma postać:

  $$
  W(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0
  $$

  gdzie wykładnik $n$ jest liczbą naturalną (wliczając zero: $n \in \{0, 1, 2, \dots\}$), a liczby $a_n, a_{n-1}, \dots, a_1, a_0 \in \mathbb{R}$ to **współczynniki wielomianu**. Liczba $a_0$ (bez $x$) nazywa się **wyrazem wolnym**.

  W **wielomianie wielu zmiennych** (np. $x$ i $y$) każdy wyraz jest iloczynem współczynnika liczbowego i potęg tych zmiennych o wykładnikach naturalnych, np. $P(x, y) = 2x^3 - 5x^2y + y^2 - 4$.
```

## Stopień wielomianu – jak szybko rośnie wyrażenie?

Po co w ogóle wprowadzono pojęcie **stopnia wielomianu**? Wyobraź sobie, że wstawiasz za $x$ ogromną liczbę, na przykład $x = 1000$, do wielomianu $W(x) = x^3 + 50x^2 + 900x + 12$.
- $x^3 = 1\,000\,000\,000$ (miliard!),
- $50x^2 = 50\,000\,000$,
- $900x = 900\,000$,
- wyraz wolny $= 12$.

Dla dużych $x$ **najwyższa potęga dominuje całą resztę** – to ona rządzi zachowaniem wielomianu. Właśnie ten najwyższy wykładnik (przy niezerowym współczynniku!) nazywamy **stopniem wielomianu** i oznaczamy symbolem $\text{st}(W)$.

- Dla wielomianu jednej zmiennej $W(x) = -2x^5 + 9x^2 - 1$ stopień wynosi $\text{st}(W) = 5$.
- Dla wielomianu stałego niezerowego, np. $C(x) = 7$ (czyli $7x^0$), stopień wynosi $\text{st}(C) = 0$.
- Wielomianowi zerowemu $Z(x) = 0$ **nie przypisuje się stopnia** (bo każdy jego współczynnik jest zerem i nie istnieje „najwyższa niezerowa potęga”).
- **Stopień wielomianu wielu zmiennych:** najpierw oblicz stopień każdego jednomianu, **dodając wykładniki wszystkich jego zmiennych**, a następnie wybierz największą z tych sum. W wielomianie $P(x, y) = 4x^3 - 7x^2y^2 + 5xy - 3$:
  - wyraz $4x^3$ ma stopień $3$,
  - wyraz $-7x^2y^2$ ma stopień $2 + 2 = 4$,
  - wyraz $5xy = 5x^1y^1$ ma stopień $1 + 1 = 2$,
  - wyraz $-3$ ma stopień $0$.
  Zatem stopień wielomianu $P(x, y)$ wynosi $4$. Dodajemy wykładniki dlatego, że po dwukrotnym powiększeniu $x$ i $y$ wyraz $x^2y^2$ rośnie $2^2 \cdot 2^2 = 2^{2+2} = 16$ razy – tak samo jak $x^4$.

### Dlaczego przy mnożeniu stopnie się dodają, a przy dodawaniu mogą spaść?

Porównaj zachowanie stopnia przy dodawaniu i przy mnożeniu dwóch wielomianów:

1. **Dodawanie i odejmowanie:** łączysz wyłącznie wyrazy z tą samą potęgą. Gdy dodasz $3x^4 + 5x^4$, otrzymasz $8x^4$ – wykładnik pozostaje równy $4$. Ponadto najwyższe wyrazy mogą mieć przeciwne współczynniki i całkowicie się znieść:

   $$
   (3x^4 + 2x^2 - 1) + (-3x^4 + 5x + 6) = 2x^2 + 5x + 5
   $$

   Dodaliśmy dwa wielomiany stopnia $4$, a wynik ma stopień $2$. Stopień sumy lub różnicy jest więc **co najwyżej** równy większemu ze stopni składników.

2. **Mnożenie:** każdy wyraz pierwszego wielomianu mnoży się przez każdy wyraz drugiego. Najwyższa potęga pierwszego wielomianu ($a_m x^m$) mnoży się przez najwyższą potęgę drugiego ($b_n x^n$). Z praw działań na potęgach wynika, że $a_m x^m \cdot b_n x^n = (a_m \cdot b_n)\,x^{m + n}$. Żadna inna para wyrazów nie da tak wysokiej potęgi, a iloczyn niezerowych liczb $a_m \cdot b_n$ jest niezerowy. Dla dwóch niezerowych wielomianów zachodzi więc stała reguła:

$$
\text{st}(W \cdot Q) = \text{st}(W) + \text{st}(Q)
$$

Jeśli mnożysz wielomian stopnia $3$ przez wielomian stopnia $2$, wynik zawsze ma stopień $3 + 2 = 5$.

## Dodawanie i odejmowanie – wyrazy podobne i pułapka minusa

Dodawanie wielomianów polega na **redukcji wyrazów podobnych**, czyli na dodaniu współczynników przy jednomianach o tej samej części literowej. Dwa jednomiany są **podobne** wtedy i tylko wtedy, gdy zawierają dokładnie te same zmienne w tych samych potęgach:

- $5x^2y$ oraz $-8x^2y$ **są podobne**, więc ich suma wynosi $5x^2y - 8x^2y = -3x^2y$.
- $5x^2y$ oraz $5xy^2$ **nie są podobne** – w pierwszym do kwadratu podniesiono $x$, a w drugim $y$. Takich wyrazów nie można połączyć w jeden jednomian.

Najczęstszy błąd rachunkowy pojawia się przy **odejmowaniu wielomianów**. Gdy obliczasz $W(x) - Q(x)$, cały wielomian $Q(x)$ musisz zapisać w nawiasie. Znak minus przed nawiasem oznacza mnożenie przez $(-1)$:

$$
-(a + b - c) = (-1) \cdot (a + b - c)
$$

Z **prawa rozdzielności mnożenia** (mnożenie sumy przez liczbę oznacza pomnożenie każdego składnika w nawiasie przez tę liczbę) wynika, że minus przed nawiasem zmienia znak każdego wyrazu w środku:

$$
-(a + b - c) = -a - b + c
$$

Znak zmienia się nie tylko przy pierwszym wyrazie w nawiasie, lecz przy każdym kolejnym. Prześledź ten mechanizm na konkretnym przykładzie.

```scene
model: matematyka/tabelka-mnozenia-wielomianow
title: Minus przed nawiasem odwraca każdy znak
caption: 'Wyrazy ustawione w kolumnach tych samych potęg. Przyciski „Dalej” i „Wstecz” w scenie prowadzą przez opuszczanie nawiasu i redukcję; pod rysunkiem możesz zamienić odejmowanie na dodawanie.'
height: 440
params: { tryb: roznica, w: "2x^3-5x^2+x-4", q: "2x^3+3x^2-6x+2", dzialanie: "-", etap: 0 }
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: zapis }, { value: 1, label: bez nawiasu }, { value: 2, label: kolumny }, { value: 3, label: wynik }]
  - id: dzialanie
    label: Działanie
    type: choice
    value: "-"
    options: [{ value: "-", label: "W − Q" }, { value: "+", label: "W + Q" }]
steps:
  - title: Cały Q w nawiasie
    text: 'Odejmujemy **cały** wielomian $Q(x)$, więc stoi w nawiasie, a przed nawiasem – minus.'
    focus: wiersz-q
    state: { etap: 0, dzialanie: "-" }
  - title: Każdy znak na przeciwny
    text: 'Minus przed nawiasem to mnożenie przez $(-1)$: wszystkie cztery wyrazy $Q$ zmieniają znak – $-2x^3 - 3x^2 + 6x - 2$. Zmienione znaki świecą na różowo.'
    focus: znaki
    state: { etap: 1, dzialanie: "-" }
  - title: Redukcja w kolumnach
    text: 'W każdej kolumnie ta sama potęga: $2x^3 - 2x^3 = 0$, $-5x^2 - 3x^2 = -8x^2$, $x + 6x = 7x$, $-4 - 2 = -6$.'
    focus: kolumny
    state: { etap: 2, dzialanie: "-" }
  - title: Stopień spadł
    text: 'Wynik $-8x^2 + 7x - 6$ ma stopień $2$, choć oba wielomiany miały stopień $3$ – wyrazy z $x^3$ zniosły się.'
    focus: wynik
    state: { etap: 3, dzialanie: "-" }
  - title: A gdyby był plus?
    text: 'Przy $W + Q$ nawias opuszczamy bez zmiany znaków: $4x^3 - 2x^2 - 5x - 2$, stopień zostaje $3$.'
    focus: wynik
    state: { etap: 3, dzialanie: "+" }
parts:
  - id: naglowek
    name: Działanie
    text: 'Oba wielomiany w nawiasach i podpowiedź, co robi znak przed nawiasem.'
  - id: kolumny
    name: Kolumny potęg
    text: 'Wyrazy podobne stoją jeden pod drugim – łączymy tylko te z tej samej kolumny.'
  - id: wiersz-w
    name: Wielomian W
    text: 'Pierwszy wielomian – jego znaki zostają bez zmian.'
  - id: wiersz-q
    name: Wielomian Q w nawiasie
    text: 'Przed nawiasem minus: dotyczy każdego wyrazu w środku, nie tylko pierwszego.'
  - id: znaki
    name: Po opuszczeniu nawiasu
    text: 'Każdy wyraz $Q$ z przeciwnym znakiem.'
  - id: wynik
    name: Wynik
    text: 'Suma w kolumnach i stopień wyniku.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” i „Wstecz” prowadzą przez kolejne etapy.'
```

```derivation
title: 'Przykład – odejmowanie wielomianów bez błędów znakowych'
intro: 'Dane są wielomiany $W(x) = 2x^3 - 5x^2 + x - 4$ oraz $Q(x) = 2x^3 + 3x^2 - 6x + 2$. Obliczamy różnicę $W(x) - Q(x)$.'
task: 'W(x) - Q(x)'
idea: 'Odejmujemy **cały** wielomian $Q(x)$, więc bierzemy go w nawias. Minus przed nawiasem to mnożenie przez $-1$ – zmienia znak każdego wyrazu w środku. Potem łączymy wyrazy podobne, czyli te z tą samą potęgą $x$.'
steps:
  - eq: 'W(x) - Q(x) = (2x^3 - 5x^2 + x - 4) - (2x^3 + 3x^2 - 6x + 2)'
    op: 'Opuszczamy nawiasy – za minusem zmieniamy znak każdego wyrazu'
    why: 'Przed pierwszym nawiasem nic nie stoi (czyli plus), więc zdejmujemy go bez zmian. Przed drugim stoi minus: odejmujemy każdy z czterech wyrazów, więc każdy zmienia znak – także $-6x$ na $+6x$ i $+2$ na $-2$.'
  - eq: '2x^3 - 5x^2 + x - 4 - 2x^3 - 3x^2 + 6x - 2'
    op: 'Grupujemy wyrazy podobne od najwyższej potęgi'
    why: 'Łączyć można wyłącznie jednomiany o tej samej części literowej, np. $x^2$ z $x^2$. Składniki sumy wolno przestawiać, o ile każdy zabiera ze sobą swój znak.'
  - eq: '(2x^3 - 2x^3) + (-5x^2 - 3x^2) + (x + 6x) + (-4 - 2)'
    op: 'Liczymy w każdym nawiasie'
    why: 'Wyrazy z $x^3$ mają przeciwne współczynniki: $2 - 2 = 0$, więc znikają. Dalej $-5 - 3 = -8$, $1 + 6 = 7$ i $-4 - 2 = -6$.'
final: 'W(x) - Q(x) = -8x^2 + 7x - 6'
result: 'Różnica wynosi $W(x) - Q(x) = -8x^2 + 7x - 6$. Zwróć uwagę: wyrazy z $x^3$ się zredukowały, więc stopień spadł z $3$ do $2$!'
```

## Mnożenie wielomianów: metoda prostokąta, która nie gubi wyrazów

Skąd właściwie bierze się reguła „przy mnożeniu dwóch nawiasów mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego”? To nie jest wymyślony rytuał, tylko **geometria pola prostokąta**!

Wyobraź sobie prostokąt, którego jeden bok dzielisz na odcinki $a$ i $b$, a drugi na odcinki $c$, $d$ i $e$. Całe pole wynosi $(a + b)(c + d + e)$, ale jednocześnie jest sumą sześciu małych prostokątów w środku: $ac + ad + ae + bc + bd + be$.

Gdy mnożysz długie wielomiany (zwłaszcza dwóch zmiennych!) tradycyjnym sposobem ze strzałkami nad nawiasami, bardzo łatwo o bałagan: gubią się minusy, a któryś iloczyn wypada po drodze. **Metoda prostokąta (tabelka mnożenia)** zamienia chaos w czystą kratownicę.

Sprawdźmy ją od razu na wymagającym przykładzie wielomianu dwóch zmiennych:

$$
(2x - y)(x^2 + 3xy - y^2)
$$

```scene
model: matematyka/tabelka-mnozenia-wielomianow
title: Metoda prostokąta
caption: 'Wyrazy pierwszego czynnika z lewej, drugiego u góry – każda kratka to jeden iloczyn. Przyciski w scenie (albo wybór etapu pod nią) prowadzą od pustej tabelki do testu liczbowego.'
height: 440
params: { tryb: iloczyn, lewy: "2x-y", gorny: "x^2+3xy-y^2", test: "2,3", etap: 0 }
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: tabelka }, { value: 1, label: iloczyny }, { value: 2, label: skosy }, { value: 3, label: wynik }, { value: 4, label: test }]
steps:
  - title: Sześć kratek
    text: 'Dwa wyrazy razy trzy wyrazy to $2 \cdot 3 = 6$ iloczynów – w tabelce każdy ma swoje miejsce, żaden nie ucieknie.'
    focus: boki
    state: { etap: 0 }
  - title: Wiersz razy kolumna
    text: 'Każda kratka to wyraz z lewej razy wyraz z góry, razem ze znakami: $2x \cdot 3xy = 6x^2y$, $(-y) \cdot (-y^2) = +y^3$.'
    focus: kratki
    state: { etap: 1 }
  - title: Wyrazy podobne na skosach
    text: '$6x^2y$ i $-x^2y$ mają tę samą część literową – leżą na jednym skosie. Tak samo $-2xy^2$ i $-3xy^2$.'
    focus: skosy
    state: { etap: 2 }
  - title: Redukcja i stopień
    text: 'Skosy dają $5x^2y$ i $-5xy^2$, rogi zostają bez zmian. Wynik $2x^3 + 5x^2y - 5xy^2 + y^3$ ma stopień $1 + 2 = 3$.'
    focus: wynik
    state: { etap: 3 }
  - title: Test liczbowy
    text: 'Dla $x = 2$, $y = 3$: przed wymnożeniem $1 \cdot 13 = 13$, po wymnożeniu też $13$. Piętnaście sekund i wiadomo, że znaki są dobre.'
    focus: test
    state: { etap: 4 }
parts:
  - id: naglowek
    name: Iloczyn
    text: 'Dwa czynniki, a po redukcji – wynik.'
  - id: boki
    name: Boki prostokąta
    text: 'Wyrazy czynników razem ze znakami: z lewej pierwszy czynnik, u góry drugi.'
  - id: kratki
    name: Kratki
    text: 'Pole każdej kratki to iloczyn jej boków – „każdy z każdym”.'
  - id: skosy
    name: Skosy
    text: 'Ten sam kolor = ta sama część literowa = wyrazy podobne.'
  - id: wynik
    name: Redukcja
    text: 'Sumy na skosach i stopień iloczynu.'
  - id: test
    name: Test liczbowy
    text: 'Ta sama wartość przed i po wymnożeniu – znak, że nic nie zginęło.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” i „Wstecz” prowadzą przez kolejne etapy.'
```

Pierwszy czynnik ma $2$ wyrazy, drugi ma $3$ wyrazy, więc rysujemy prostokąt $2 \times 3$ (łącznie dokładnie $6$ kratek – od razu widzisz, że nie możesz pominąć żadnego iloczynu!). Wyrazy pierwszego wielomianu wpisujemy z lewej strony (razem ze znakami!), a wyrazy drugiego na górze:

```text
          |    x^2    |   +3xy    |   -y^2
----------+-----------+-----------+-----------
   2x     |    2x^3   |  +6x^2y   |  -2xy^2
----------+-----------+-----------+-----------
   -y     |   -x^2y   |  -3xy^2   |   +y^3
```

A teraz najlepsza sztuczka tej metody: **wyrazy podobne leżą na skosach (przekątnych) tabelki!** Prześledź zbieranie wyników ze wszystkich sześciu kratek:

```derivation
title: 'Przykład – mnożenie wielomianów dwóch zmiennych z tabelki'
task: '(2x - y)(x^2 + 3xy - y^2)'
idea: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – tabelka $2 \times 3$ daje sześć kratek. Wyrazy podobne leżą na skosach tabelki; na końcu je redukujemy.'
steps:
  - text: 'Górny wiersz mnożyliśmy przez $2x$, a dolny przez $-y$:'
    eq: '(2x - y)(x^2 + 3xy - y^2) = 2x^3 + 6x^2y - 2xy^2 - x^2y - 3xy^2 + y^3'
    op: 'Grupujemy wyrazy podobne ze skosów tabelki'
    why: 'Wyrazy podobne mają te same zmienne w tych samych potęgach: łączymy $6x^2y$ z $-x^2y$ oraz $-2xy^2$ z $-3xy^2$. Przy mnożeniu potęg tej samej zmiennej dodajemy wykładniki, np. $2x \cdot 3xy = 6x^2y$.'
  - eq: '2x^3 + (6x^2y - x^2y) + (-2xy^2 - 3xy^2) + y^3'
    op: 'Dodajemy współczynniki w nawiasach'
    why: 'Przy $x^2y$: $6 - 1 = 5$ (samo $-x^2y$ to $-1 \cdot x^2y$). Przy $xy^2$: $-2 - 3 = -5$.'
final: '(2x - y)(x^2 + 3xy - y^2) = 2x^3 + 5x^2y - 5xy^2 + y^3'
result: 'Wszystkie cztery wyrazy wyniku mają stopień $3$ (dla $x^3$ to $3$, dla $x^2y$ to $2 + 1 = 3$, dla $xy^2$ to $1 + 2 = 3$, dla $y^3$ to $3$). Stopień iloczynu wynosi $1 + 2 = 3$ – dokładnie zgodnie z regułą dodawania stopni!'
```

```callout
kind: wskazowka
title: Szybki detektor błędów – test jedynki i dwójki!
text: 'Skąd mieć pewność, że podczas mnożenia nie wkradł się błąd ze znakiem? Wstaw konkretne, małe liczby za zmienne do **wyrażenia początkowego** oraz do **wyniku**. Taki 15-sekundowy test na sprawdzianie potrafi uratować pełną punktację.'
```

```derivation
title: 'Sprawdźmy wynik na liczbach: $x = 2$ i $y = 3$'
intro: 'Porównujemy wartość wyrażenia przed wymnożeniem i wartość otrzymanego wielomianu dla $x = 2$ oraz $y = 3$.'
idea: 'Wyrażenia równe dla wszystkich $x$ i $y$ muszą dać tę samą liczbę także dla konkretnych wartości. Liczymy więc obie strony dla $x = 2$, $y = 3$ – różne wyniki oznaczałyby błąd w mnożeniu.'
parts:
  - label: 'Przed wymnożeniem'
    task: '(2x - y)(x^2 + 3xy - y^2)'
    steps:
      - eq: '(2 \cdot 2 - 3)(2^2 + 3 \cdot 2 \cdot 3 - 3^2)'
        op: 'Liczymy zawartość obu nawiasów'
        why: 'W pierwszym nawiasie $4 - 3 = 1$. W drugim najpierw potęgi i iloczyn, potem dodawanie i odejmowanie: $4 + 18 - 9 = 13$.'
      - eq: '1 \cdot 13'
    final: '(2x - y)(x^2 + 3xy - y^2) = 13 \ \text{dla} \ x = 2,\ y = 3'
  - label: 'Po wymnożeniu'
    task: '2x^3 + 5x^2y - 5xy^2 + y^3'
    steps:
      - eq: '2 \cdot 2^3 + 5 \cdot 2^2 \cdot 3 - 5 \cdot 2 \cdot 3^2 + 3^3'
        op: 'Każdy wyraz osobno: najpierw potęgi, potem iloczyny'
        why: '$2 \cdot 8 = 16$, $5 \cdot 4 \cdot 3 = 60$, $5 \cdot 2 \cdot 9 = 90$ oraz $3^3 = 27$. Minus przed trzecim wyrazem zostaje jako odejmowanie.'
      - eq: '16 + 60 - 90 + 27'
    final: '2x^3 + 5x^2y - 5xy^2 + y^3 = 13 \ \text{dla} \ x = 2,\ y = 3'
result: 'Oba wyniki są identyczne ($13 = 13$), co potwierdza poprawność mnożenia.'
```

## Poćwicz samodzielnie

Spróbuj rozwiązać dwa zadania na kartce (korzystając z tabelki mnożenia!), a dopiero potem odsłoń rozwiązanie.

```reveal
title: Zadanie 1 – Mnożenie i odejmowanie wielomianów jednej zmiennej
prompt: 'Dane są wielomiany $P(x) = 3x^2 - 2x + 1$ oraz $Q(x) = x - 4$. Oblicz $P(x) \cdot Q(x) - (3x^3 - 10x^2)$ i podaj stopień otrzymanego wielomianu.'
hint: 'Najpierw policz iloczyn $(3x^2 - 2x + 1)(x - 4)$ w tabelce $2 \times 3$. Następnie odejmij nawias $(3x^3 - 10x^2)$, pamiętając o zmianie obu znaków w środku.'
idea: 'Najpierw sam iloczyn – każdy wyraz z każdym, w tabelce $2 \times 3$. Potem odejmujemy drugi wielomian w nawiasie: minus zmienia znak każdego jego wyrazu.'
parts:
  - label: 'Iloczyn $P(x) \cdot Q(x)$'
    task: '(3x^2 - 2x + 1)(x - 4)'
    steps:
      - text: 'Wiersz dla $x$ daje $3x^3$, $-2x^2$, $+x$, a wiersz dla $-4$ daje $-12x^2$, $+8x$ (minus razy minus), $-4$:'
        eq: '(3x^2 - 2x + 1)(x - 4) = 3x^3 - 2x^2 + x - 12x^2 + 8x - 4'
        op: 'Redukujemy wyrazy podobne'
        why: 'Łączymy jednomiany o tej samej potędze: $-2x^2 - 12x^2 = -14x^2$ oraz $x + 8x = 9x$. Wyraz $3x^3$ i wyraz wolny $-4$ nie mają pary.'
    final: 'P(x) \cdot Q(x) = 3x^3 - 14x^2 + 9x - 4'
  - label: 'Odejmowanie'
    task: 'P(x) \cdot Q(x) - (3x^3 - 10x^2)'
    steps:
      - eq: '(3x^3 - 14x^2 + 9x - 4) - (3x^3 - 10x^2)'
        op: 'Opuszczamy nawiasy – za minusem zmieniamy znaki'
        why: 'Odejmujemy cały wielomian, więc minus przed nawiasem działa jak mnożenie przez $-1$: $+3x^3$ staje się $-3x^3$, a $-10x^2$ staje się $+10x^2$.'
      - eq: '3x^3 - 14x^2 + 9x - 4 - 3x^3 + 10x^2'
        op: 'Redukujemy wyrazy podobne'
        why: 'Wyrazy z $x^3$ się znoszą ($3x^3 - 3x^3 = 0$), a przy $x^2$ mamy $-14x^2 + 10x^2 = -4x^2$.'
    final: 'P(x) \cdot Q(x) - (3x^3 - 10x^2) = -4x^2 + 9x - 4'
result: 'Otrzymany wielomian $-4x^2 + 9x - 4$ ma stopień **$2$** – stopień to najwyższa potęga $x$, a wyrazy z $x^3$ się zredukowały.'
```

```reveal
title: Zadanie 2 – Wielomian dwóch zmiennych metodą prostokąta
prompt: 'Wykonaj mnożenie $(x - 3y)(2x + y - 1)$, zredukuj wyrazy podobne i podaj stopień otrzymanego wielomianu.'
hint: 'Narysuj tabelkę $2 \times 3$: w wierszach wpisz $x$ oraz $-3y$, a w kolumnach $2x$, $+y$ oraz $-1$. Uważaj na znak przy $(-3y) \cdot (-1)$.'
idea: 'Tabelka $2 \times 3$: w wierszach $x$ i $-3y$, w kolumnach $2x$, $y$ i $-1$. Każdy wiersz mnożymy osobno, potem dodajemy wszystkie sześć kratek i redukujemy wyrazy podobne. Na koniec szybki test na liczbach.'
parts:
  - label: 'Wiersz dla $x$'
    task: 'x \cdot (2x + y - 1)'
    steps:
      - eq: 'x \cdot (2x + y - 1)'
        op: '$x$ mnoży każdy wyraz w nawiasie'
        why: 'Rozdzielność mnożenia. Przy $x \cdot 2x$ dodajemy wykładniki: $x \cdot x = x^2$.'
    final: 'x \cdot (2x + y - 1) = 2x^2 + xy - x'
  - label: 'Wiersz dla $-3y$'
    task: '(-3y) \cdot (2x + y - 1)'
    steps:
      - eq: '(-3y) \cdot (2x + y - 1)'
        op: '$-3y$ mnoży każdy wyraz w nawiasie'
        why: 'Uwaga na znaki: $(-3y) \cdot 2x = -6xy$, $(-3y) \cdot y = -3y^2$, a $(-3y) \cdot (-1) = +3y$, bo minus razy minus daje plus.'
    final: '(-3y) \cdot (2x + y - 1) = -6xy - 3y^2 + 3y'
  - label: 'Suma kratek'
    task: '(x - 3y)(2x + y - 1)'
    steps:
      - eq: '2x^2 + xy - x - 6xy - 3y^2 + 3y'
        op: 'Redukujemy wyrazy podobne: $xy - 6xy = -5xy$'
        why: 'Iloczyn całych wielomianów to suma wszystkich sześciu kratek. Jedyną parą wyrazów podobnych (te same litery w tych samych potęgach) są $xy$ i $-6xy$.'
    final: '(x - 3y)(2x + y - 1) = 2x^2 - 5xy - 3y^2 - x + 3y'
  - label: 'Test: $x = 2$, $y = 1$'
    steps:
      - text: 'Przed wymnożeniem:'
        eq: '(2 - 3)(4 + 1 - 1) = (-1) \cdot 4 = -4'
        op: 'Te same liczby wstawiamy do wyniku'
        why: 'Jeśli mnożenie jest poprawne, wynik też musi dać $-4$ – podstawienie małych liczb w kilka sekund wykrywa błąd znakowy.'
    final: '2 \cdot 4 - 5 \cdot 2 \cdot 1 - 3 \cdot 1 - 2 + 3 = -4'
result: 'Wynik mnożenia to $2x^2 - 5xy - 3y^2 - x + 3y$. Wyrazy $2x^2$, $-5xy$ i $-3y^2$ mają stopień $2$ (w $xy$ sumujemy wykładniki: $1 + 1$), a $-x$ i $3y$ – stopień $1$, więc stopień wielomianu wynosi **$2$**.'
```

## Trening rozpoznawania i stopni

```match
title: Połącz wyrażenie z prawdziwą informacją o nim
pairs:
  - { left: '$W(x) = \frac{1}{3}x^4 - \sqrt{7}\,x + 2$', right: 'Wielomian jednej zmiennej stopnia 4' }
  - { left: '$P(x, y) = 2x^3y^2 - 5x^4 + y$', right: 'Wielomian dwóch zmiennych stopnia 5' }
  - { left: '$f(x) = x^3 + \frac{2}{x} - 1$', right: 'To NIE jest wielomian (ujemny wykładnik przy $x$)' }
  - { left: '$(x^3 - 2x) \cdot (4x^2 + 5)$', right: 'Iloczyn wielomianów – wynik ma stopień 5' }
  - { left: '$(x^3 + 4x) + (-x^3 + 2x - 1)$', right: 'Suma wielomianów – po redukcji wynik ma stopień 1' }
```

## Sprawdź się

```quiz
title: Wielomiany – szybki sprawdzian zrozumienia
questions:
  - question: 'Które z poniższych wyrażeń JEST wielomianem zmiennej $x$?'
    options:
      - text: '$x^2 + \sqrt{x} - 3$'
        feedback: 'Pierwiastek ze zmiennej to $\sqrt{x} = x^{\frac{1}{2}}$. Wykładnik ułamkowy dyskwalifikuje wyrażenie jako wielomian.'
      - text: '$\frac{5}{x^2} + 2x - 1$'
        feedback: 'Zmienna $x$ stoi w mianowniku ($\frac{5}{x^2} = 5x^{-2}$), a wykładnik ujemny jest niedozwolony w wielomianie.'
      - text: '$\sqrt{3}\,x^3 - \frac{x}{4} + 7$'
        correct: true
      - text: '$3^x - x^2 + 1$'
        feedback: 'W wyrazie $3^x$ zmienna stoi w wykładniku, a nie w podstawie potęgi.'
    explanation: 'W wyrażeniu $\sqrt{3}\,x^3 - \frac{1}{4}x + 7$ pierwiastek i ułamek dotyczą wyłącznie współczynników liczbowych, natomiast wszystkie wykładniki przy $x$ ($3$, $1$, $0$) są liczbami naturalnymi.'
  - question: 'Wielomian $W(x)$ ma stopień $4$, a wielomian $Q(x)$ ma stopień $4$. Co możesz z całą pewnością powiedzieć o stopniach wielomianów $W(x) \cdot Q(x)$ oraz $W(x) + Q(x)$?'
    options:
      - text: 'Iloczyn ma zawsze stopień $16$, a suma ma zawsze stopień $4$.'
        feedback: 'Przy mnożeniu potęg wykładniki się dodają ($x^4 \cdot x^4 = x^8$), a nie mnożą! Ponadto w sumie wyrazy z $x^4$ mogą się zredukować.'
      - text: 'Iloczyn ma zawsze stopień $8$, a suma ma stopień co najwyżej $4$ (lub jest wielomianem zerowym).'
        correct: true
      - text: 'Iloczyn ma zawsze stopień $8$, a suma ma zawsze stopień $4$.'
        feedback: 'A co, jeśli $W(x) = x^4 + 2x$ i $Q(x) = -x^4 + 5$? Wtedy $W(x) + Q(x) = 2x + 5$ i stopień spada do $1$!'
      - text: 'Zarówno iloczyn, jak i suma mogą mieć dowolny stopień od $0$ do $8$.'
        feedback: 'W iloczynie niezerowych wielomianów najwyższe wyrazy nie mogą się zredukować, więc stopień iloczynu jest dokładnie równy $4 + 4 = 8$.'
    explanation: 'Przy mnożeniu wykładniki najwyższych potęg dodają się ($4 + 4 = 8$), a niezerowe współczynniki przy tych najwyższych potęgach dają niezerowy iloczyn. Przy dodawaniu najwyższe wyrazy mogą się znieść, więc stopień sumy nie przekracza $4$, ale może być mniejszy.'
  - question: 'Dane są wielomiany $W(x) = 4x^2 - 3x + 5$ oraz $Q(x) = 2x^2 - 7x + 1$. Ile wynosi $W(x) - Q(x)$?'
    options:
      - text: '$2x^2 - 10x + 6$'
        feedback: 'Minus przed drugim nawiasem zmienił tylko znak przy $2x^2$, a powinien zmienić znaki przy WSZYSTKICH wyrazach $Q(x)$.'
      - text: '$2x^2 + 4x + 4$'
        correct: true
      - text: '$2x^2 - 10x + 4$'
        feedback: 'Sprawdź znak przy wyrazie z $x$: odejmując $-7x$, dodajemy $7x$, więc $-3x + 7x = 4x$.'
      - text: '$2x^2 + 4x + 6$'
        feedback: 'Sprawdź wyraz wolny: $5 - (+1) = 4$, a nie $6$.'
    explanation: |
      Zapisujemy różnicę z nawiasem wokół całego wielomianu $Q(x)$:

      $$
      (4x^2 - 3x + 5) - (2x^2 - 7x + 1)
      $$

      Opuszczamy drugi nawias, zmieniając znak każdego wyrazu w środku:

      $$
      4x^2 - 3x + 5 - 2x^2 + 7x - 1
      $$

      Po redukcji wyrazów podobnych otrzymujemy:

      $$
      2x^2 + 4x + 4
      $$
  - question: 'Jaki współczynnik stoi przy wyrazie $xy$ po wymnożeniu i zredukowaniu wyrażenia $(3x - 2y)(x + 5y)$?'
    options:
      - text: '$17$'
        feedback: 'Zwróć uwagę na minus przed $2y$: daje on iloczyn $-2y \cdot x = -2xy$, a nie $+2xy$.'
      - text: '$-13$'
        feedback: 'Porównaj oba składniki z $xy$: $3x \cdot 5y = +15xy$ oraz $(-2y) \cdot x = -2xy$. Suma ma znak dodatni.'
      - text: '$13$'
        correct: true
      - text: '$3$'
        feedback: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego: $3x \cdot 5y = 15xy$ i $(-2y) \cdot x = -2xy$.'
    explanation: 'W tabelce mnożenia otrzymujemy wyrazy $3x^2$, $+15xy$, $-2xy$ oraz $-10y^2$. Po redukcji $15xy - 2xy = 13xy$, więc szukany współczynnik to $13$.'
```

## Podsumowanie

- **Wielomian to „liczba w bazie $x$”:** składa się z jednomianów, w których wszystkie wykładniki przy zmiennych są **liczbami naturalnymi** ($0, 1, 2, \dots$). Zmienna nigdy nie stoi w mianowniku, pod pierwiastkiem ani w wykładniku (ale współczynniki liczbowe mogą być dowolnymi liczbami rzeczywistymi!).
- **Stopień wielomianu** jednej zmiennej to najwyższy wykładnik przy niezerowym współczynniku, a wielomianu wielu zmiennych – największa z sum wykładników w jego jednomianach.
- **Stopnie w działaniach:** przy dodawaniu i odejmowaniu stopień nie rośnie (a gdy najwyższe wyrazy się zredukują, może nawet zmaleć!). Przy mnożeniu dwóch niezerowych wielomianów stopnie **zawsze się dodają**: $\text{st}(W \cdot Q) = \text{st}(W) + \text{st}(Q)$.
- **Odejmowanie wymaga nawiasu:** minus przed nawiasem odwraca znak **każdego** wyrazu wewnątrz.
- **Metoda prostokąta (tabelka mnożenia)** zamienia mnożenie długich wielomianów jednej i wielu zmiennych w czytelną siatkę, z której wyrazy podobne czyta się po przekątnych, a szybkie podstawienie małych liczb pozwala natychmiast wykryć pomyłkę rachunkową.
