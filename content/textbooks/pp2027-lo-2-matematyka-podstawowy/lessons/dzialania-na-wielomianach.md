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

## Tajemnica zwykłej liczby 4507

Zatrzymaj się na sekundę przy całkiem zwyczajnej liczbie $4507$. Na co dzień czytasz ją jednym tchem, ale spójrz, co kryje się w jej zapisie dziesiętnym:

$$
4507 = 4 \cdot 10^3 + 5 \cdot 10^2 + 0 \cdot 10^1 + 7 \cdot 10^0
$$

Każda cyfra stoi przy kolejnej potędze dziesiątki. A teraz zrób jeden śmiały krok: zamiast sztywnej liczby $10$ wstaw w to miejsce zmienną $x$, pod którą możesz podstawić dowolną liczbę rzeczywistą:

$$
W(x) = 4x^3 + 5x^2 + 0x + 7 = 4x^3 + 5x^2 + 7
$$

Właśnie na Twoich oczach powstał **wielomian**! Wielomian to w gruncie rzeczy „uogólniona liczba” w systemie pozycyjnym, tylko zamiast sztywnej bazy $10$ bazą jest dowolne $x$, a zamiast samych cyfr od $0$ do $9$ przed potęgami mogą stać dowolne liczby rzeczywiste (także ujemne, ułamkowe czy z pierwiastkami).

Dlaczego wielomiany pojawiają się w matematyce, fizyce i informatyce dosłownie wszędzie? Bo potrafią opisywać niemal dowolne kształty i zależności za pomocą zaledwie trzech najbardziej podstawowych operacji: **dodawania, odejmowania i mnożenia**. Kiedy wycinasz narożniki z kartonu, żeby złożyć pudełko, jego objętość wyraża się wielomianem trzeciego stopnia. Kiedy komputer rysuje gładką czcionkę na ekranie albo krzywą w grze 3D, też liczy wartości wielomianów!

## Czym naprawdę jest wielomian? Test bramki wykładników

Zanim zaczniemy wykonywać działania, ustalmy bardzo dokładnie, co zasługuje na nazwę „wielomian”, a co zostaje przed bramką.

Podstawową cegiełką wielomianu jest **jednomian** – czyli iloczyn liczby (nazywanej **współczynnikiem**) i jednej lub kilku zmiennych podniesionych wyłącznie do **potęg naturalnych** ($0, 1, 2, 3, \dots$). Przykłady jednomianów to $5x^3$, $-2x$, $\frac{1}{3}x^2y^4$, a nawet sama liczba $7$, bo możemy ją zapisać jako $7x^0$.

**Wielomian** to po prostu skończona suma jednomianów.

### Głębokie „dlaczego?”: czemu 1/x ani √x nie są wielomianami?

Wielu uczniów uczy się na pamięć listy zakazów („nie dziel przez $x$, nie bierz pierwiastka z $x$”), ale za tym zakazem stoi bardzo konkretna przyczyna. Zapiszmy podejrzane wyrażenia w postaci potęg:

- $\frac{1}{x} = x^{-1}$ – wykładnik wynosi $-1$, a to **nie jest** liczba naturalna. Co więcej, dla $x = 0$ wyrażenie $\frac{1}{x}$ „wybucha” (dzielenie przez zero nie istnieje!). Prawdziwy wielomian jest jak pancerny wzór: możesz do niego wstawić **absolutnie każdą** liczbę rzeczywistą $x$ i zawsze dostaniesz poprawny wynik.
- $\sqrt{x} = x^{\frac{1}{2}}$ – wykładnik to ułamek $\frac{1}{2}$, a nie liczba naturalna. Do tego wyrażenie odmawia współpracy dla liczb ujemnych (w zbiorze liczb rzeczywistych nie policzysz $\sqrt{-4}$).
- $2^x$ – tu zmienna $x$ uciekła aż do wykładnika, więc to funkcja wykładnicza, a nie wielomian.

A co z wyrażeniem $\frac{1}{2}x^3 - \sqrt{5}\,x + \pi$? Sprawdź uważnie: ułamek $\frac{1}{2}$ i pierwiastek $\sqrt{5}$ dotyczą **liczb (współczynników)**, a nie zmiennej $x$! Sama zmienna $x$ występuje w potęgach $3$, $1$ i $0$. Wszystkie wykładniki przy $x$ są naturalne, więc to **pełnoprawny wielomian**!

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

  $W(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$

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
- Dla wielomianu stałego niezerowego, np. $C(x) = 7 = 7x^0$, stopień wynosi $\text{st}(C) = 0$.
- Wielomianowi zerowemu $Z(x) = 0$ **nie przypisuje się stopnia** (bo każdy jego współczynnik jest zerem i nie istnieje „najwyższa niezerowa potęga”).
- A jak wyznaczyć stopień **wielomianu wielu zmiennych**? Najpierw obliczasz stopień każdego jednomianu, **dodając wykładniki wszystkich jego zmiennych**, a potem wybierasz największą z tych sum. Na przykład w wielomianie $P(x, y) = 4x^3 - 7x^2y^2 + 5xy - 3$:
  - wyraz $4x^3$ ma stopień $3$,
  - wyraz $-7x^2y^2$ ma stopień $2 + 2 = 4$,
  - wyraz $5xy = 5x^1y^1$ ma stopień $1 + 1 = 2$,
  - wyraz $-3$ ma stopień $0$.
  Zatem stopień całego wielomianu $P(x, y)$ wynosi $4$. Dlaczego dodajemy wykładniki? Bo jeśli jednocześnie powiększysz $x$ oraz $y$ dwukrotnie, to wyraz $x^2y^2$ urośnie $2^2 \cdot 2^2 = 2^{2+2} = 16$ razy – dokładnie tak samo jak $x^4$!

### Dlaczego przy mnożeniu stopnie się DODAJĄ, a przy dodawaniu mogą spaść?

Spójrz na różnicę między dodawaniem a mnożeniem dwóch wielomianów:

1. **Dodawanie i odejmowanie:** łączysz ze sobą wyłącznie wyrazy z tą samą potęgą (jak banknoty stuzłotowe ze stuzłotowymi, a dziesięciozłotowe z dziesięciozłotowymi). Gdy dodasz $3x^4 + 5x^4$, dostaniesz $8x^4$ – potęga $x^4$ **nie zmienia się** w $x^8$! Co więcej, najwyższe wyrazy mogą mieć przeciwne znaki i całkowicie się znieść, na przykład $(3x^4 + 2x^2 - 1) + (-3x^4 + 5x + 6) = 2x^2 + 5x + 5$. Dodaliśmy dwa wielomiany stopnia $4$, a wynik ma stopień zaledwie $2$! Zatem stopień sumy lub różnicy jest **co najwyżej** równy większemu ze stopni składników.

2. **Mnożenie:** tu każdy wyraz pierwszego wielomianu mnoży się przez każdy wyraz drugiego. Najwyższa potęga pierwszego wielomianu ($a_m x^m$) spotyka najwyższą potęgę drugiego ($b_n x^n$). Z praw działań na potęgach mamy $a_m x^m \cdot b_n x^n = (a_m \cdot b_n)\,x^{m + n}$. Żadna inna para wyrazów nie da już tak wysokiej potęgi, więc ten składnik nie ma się z czym zredukować. Ponieważ $a_m \neq 0$ i $b_n \neq 0$, ich iloczyn też jest niezerowy. Dlatego dla dwóch niezerowych wielomianów zachodzi żelazna reguła:

$$
\text{st}(W \cdot Q) = \text{st}(W) + \text{st}(Q)
$$

Jeśli mnożysz wielomian stopnia $3$ przez wielomian stopnia $2$, wynik **zawsze** ma stopień $3 + 2 = 5$.

## Dodawanie i odejmowanie – zasada jabłek i pułapka minusa

Dodawanie wielomianów opiera się na **redukcji wyrazów podobnych**. Dwa jednomiany są **podobne** wtedy i tylko wtedy, gdy mają **identyczną część literową** (te same zmienne w dokładnie tych samych potęgach):

- $5x^2y$ oraz $-8x^2y$ **są podobne** $\Rightarrow 5x^2y - 8x^2y = -3x^2y$.
- $5x^2y$ oraz $5xy^2$ **NIE są podobne** – w pierwszym do kwadratu podniesione jest $x$, w drugim $y$. Nie wolno ich łączyć w jeden wyraz!

Najczęstszy błąd w całej algebrze pojawia się przy **odejmowaniu wielomianów**. Jeśli masz policzyć $W(x) - Q(x)$, to cały wielomian $Q(x)$ **musi** wylądować w nawiasie. Znak minus przed nawiasem to skrót od mnożenia przez $(-1)$:

$$
-(a + b - c) = (-1)\cdot(a + b - c) = -a - b + c
$$

Minus przed nawiasem **zmienia znak każdego wyrazu w środku**, a nie tylko pierwszego! Prześledź to krok po kroku na konkretnym przykładzie.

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

```steps
title: 'Odejmowanie wielomianów bez błędów znakowych: $W(x) - Q(x)$'
steps:
  - icon: 1️⃣
    title: Zapisz oba wielomiany w nawiasach
    text: 'Dane są $W(x) = 2x^3 - 5x^2 + x - 4$ oraz $Q(x) = 2x^3 + 3x^2 - 6x + 2$. Zapisujemy różnicę z nawiasami: $(2x^3 - 5x^2 + x - 4) - (2x^3 + 3x^2 - 6x + 2)$.'
  - icon: 2️⃣
    title: Opuść nawiasy, pilnując minusa!
    text: 'Pierwszy nawias po prostu zdejmujemy. Przed drugim stoi minus, więc **wszystkie cztery znaki** w środku odwracają się na przeciwne: $2x^3 - 5x^2 + x - 4 - 2x^3 - 3x^2 + 6x - 2$.'
  - icon: 3️⃣
    title: Pogrupuj wyrazy podobne od najwyższej potęgi
    text: 'Zbieramy razem te same potęgi $x$: $(2x^3 - 2x^3) + (-5x^2 - 3x^2) + (x + 6x) + (-4 - 2)$.'
  - icon: 4️⃣
    title: Wykonaj redukcję i odczytaj stopień wyniku
    text: 'Otrzymujemy $0x^3 - 8x^2 + 7x - 6 = -8x^2 + 7x - 6$. Zwróć uwagę: wyrazy z $x^3$ całkowicie się zredukowały, więc stopień spadł z $3$ do $2$!'
done: Minus rozbrojony!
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

Spójrz, jak elegancko wypełniła się każda kratka:
- górny wiersz (mnożymy przez $2x$): $2x \cdot x^2 = 2x^3$, $2x \cdot 3xy = 6x^2y$, $2x \cdot (-y^2) = -2xy^2$,
- dolny wiersz (mnożymy przez $-y$): $(-y) \cdot x^2 = -x^2y$, $(-y) \cdot 3xy = -3xy^2$, $(-y) \cdot (-y^2) = +y^3$.

A teraz najlepsza sztuczka tej metody: **wyrazy podobne leżą na skosach (przekątnych) tabelki!**
- lewy górny róg: $2x^3$,
- pierwsza przekątna ($x^2y$): $6x^2y - x^2y = 5x^2y$,
- druga przekątna ($xy^2$): $-2xy^2 - 3xy^2 = -5xy^2$,
- prawy dolny róg: $+y^3$.

Zapisujemy gotowy wynik:

$$
(2x - y)(x^2 + 3xy - y^2) = 2x^3 + 5x^2y - 5xy^2 + y^3
$$

Zauważ jeszcze jedną rzecz: w tym przykładzie wszystkie wyrazy wyniku mają stopień $3$ (sprawdź: $x^3 \to 3$, $x^2y \to 2+1=3$, $xy^2 \to 1+2=3$, $y^3 \to 3$), a stopień całego iloczynu wynosi $1 + 2 = 3$ – dokładnie zgodnie z regułą dodawania stopni!

```callout
kind: wskazowka
title: Szybki detektor błędów – test jedynki i dwójki!
text: |
  Skąd mieć pewność, że podczas mnożenia nie wkradł się błąd ze znakiem? Wstaw konkretne, małe liczby za zmienne do **wyrażenia początkowego** oraz do **wyniku**!

  Sprawdźmy nasz przykład $(2x - y)(x^2 + 3xy - y^2) = 2x^3 + 5x^2y - 5xy^2 + y^3$ dla $x = 2$ i $y = 3$:
  - Przed wymnożeniem: $(2\cdot 2 - 3)(2^2 + 3\cdot 2\cdot 3 - 3^2) = (1)(4 + 18 - 9) = 1 \cdot 13 = 13$.
  - W naszym wyniku: $2\cdot 2^3 + 5\cdot 2^2\cdot 3 - 5\cdot 2\cdot 3^2 + 3^3 = 16 + 60 - 90 + 27 = 13$.

  Oba wyniki są identyczne ($13 = 13$)! Taki 15-sekundowy test na sprawdzianie potrafi uratować pełną punktację.
```

## Poćwicz samodzielnie

Spróbuj rozwiązać dwa zadania na kartce (korzystając z tabelki mnożenia!), a dopiero potem odsłoń rozwiązanie.

```reveal
title: Zadanie 1 – Mnożenie i odejmowanie wielomianów jednej zmiennej
prompt: 'Dane są wielomiany $P(x) = 3x^2 - 2x + 1$ oraz $Q(x) = x - 4$. Oblicz $P(x) \cdot Q(x) - (3x^3 - 10x^2)$ i podaj stopień otrzymanego wielomianu.'
hint: 'Najpierw policz iloczyn $(3x^2 - 2x + 1)(x - 4)$ w tabelce $2 \times 3$. Następnie odejmij nawias $(3x^3 - 10x^2)$, pamiętając o zmianie obu znaków w środku.'
answer: |
  **Krok 1.** Mnożymy $P(x) \cdot Q(x) = (3x^2 - 2x + 1)(x - 4)$:
  - wiersz dla $x$: $3x^3$, $-2x^2$, $+x$,
  - wiersz dla $-4$: $-12x^2$, $+8x$, $-4$.

  Po redukcji wyrazów podobnych:
  $P(x) \cdot Q(x) = 3x^3 - 14x^2 + 9x - 4$.

  **Krok 2.** Odejmujemy $(3x^3 - 10x^2)$ i zmieniamy znaki za minusem:
  $(3x^3 - 14x^2 + 9x - 4) - (3x^3 - 10x^2) = 3x^3 - 14x^2 + 9x - 4 - 3x^3 + 10x^2 = -4x^2 + 9x - 4$.

  **Odpowiedź:** Otrzymany wielomian to $-4x^2 + 9x - 4$, a jego stopień wynosi **$2$** (wyrazy z $x^3$ się zredukowały).
```

```reveal
title: Zadanie 2 – Wielomian dwóch zmiennych metodą prostokąta
prompt: 'Wykonaj mnożenie $(x - 3y)(2x + y - 1)$, zredukuj wyrazy podobne i podaj stopień otrzymanego wielomianu.'
hint: 'Narysuj tabelkę $2 \times 3$: w wierszach wpisz $x$ oraz $-3y$, a w kolumnach $2x$, $+y$ oraz $-1$. Uważaj na znak przy $(-3y) \cdot (-1)$.'
answer: |
  **Wiersz dla $x$:**
  $x \cdot 2x = 2x^2$, $\quad x \cdot y = xy$, $\quad x \cdot (-1) = -x$.

  **Wiersz dla $-3y$:**
  $(-3y) \cdot 2x = -6xy$, $\quad (-3y) \cdot y = -3y^2$, $\quad (-3y) \cdot (-1) = +3y$.

  **Sumujemy wszystkie 6 kratek i redukujemy wyrazy podobne ($xy - 6xy = -5xy$):**
  $(x - 3y)(2x + y - 1) = 2x^2 - 5xy - 3y^2 - x + 3y$.

  **Stopień wielomianu:** wyrazy $2x^2$, $-5xy$ oraz $-3y^2$ mają stopień $2$, natomiast $-x$ i $3y$ mają stopień $1$. Stopień całego wielomianu wynosi **$2$**.

  *(Szybki test dla $x = 2, y = 1$: $(2 - 3)(4 + 1 - 1) = -4$ oraz $2\cdot 4 - 5\cdot 2\cdot 1 - 3\cdot 1 - 2 + 3 = 8 - 10 - 3 - 2 + 3 = -4$. Zgadza się!)*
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
    explanation: 'Przy mnożeniu wykładniki najwyższych potęg dodają się ($4 + 4 = 8$), a niezerowe współczynniki wiodące dają niezerowy iloczyn. Przy dodawaniu najwyższe wyrazy mogą się znieść, więc stopień nie przekracza $4$, ale może być mniejszy.'
  - question: 'Dane są wielomiany $W(x) = 4x^2 - 3x + 5$ oraz $Q(x) = 2x^2 - 7x + 1$. Ile wynosi $W(x) - Q(x)$?'
    options:
      - text: '$2x^2 - 10x + 6$'
        feedback: 'Minus przed drugim nawiasem zmienił tylko znak przy $2x^2$, a powinien zmienić znaki przy WSZYSTKICH wyrazach $Q(x)$.'
      - text: '$2x^2 + 4x + 4$'
        correct: true
      - text: '$2x^2 - 10x + 4$'
        feedback: 'Sprawdź znak przy wyrazie z $x$: mamy $-3x - (-7x) = -3x + 7x = +4x$.'
      - text: '$2x^2 + 4x + 6$'
        feedback: 'Sprawdź wyraz wolny: $5 - (+1) = 4$, a nie $6$.'
    explanation: '$(4x^2 - 3x + 5) - (2x^2 - 7x + 1) = 4x^2 - 3x + 5 - 2x^2 + 7x - 1 = 2x^2 + 4x + 4$.'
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
