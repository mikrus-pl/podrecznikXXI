---
title: 'Działania na wyrażeniach wymiernych: dziedzina, skracanie i wspólny mianownik'
requirements: ["II.6"]
minutes: 45
status: szkic
goals:
  - 'wyznaczysz dziedzinę złożonego wyrażenia wymiernego przed wykonaniem skracania lub dzielenia – z uwzględnieniem zer licznika dzielnika,'
  - 'skrócisz ułamek algebraiczny poprzez rozkład licznika i mianownika na czynniki, unikając błędnego skracania składników sumy,'
  - 'pomnożysz i podzielisz wyrażenia wymierne, skracając wspólne czynniki jeszcze przed wymnażaniem wielomianów,'
  - 'dodasz i odejmiesz wyrażenia wymierne o różnych mianownikach, budując najmniejszy wspólny mianownik i pilnując znaku minus przed ułamkiem.'
keywords: [wyrażenie wymierne, ułamek algebraiczny, dziedzina wyrażenia, skracanie ułamków, wspólny mianownik, mnożenie wyrażeń wymiernych, dzielenie wyrażeń wymiernych]
---

## Dwie pompy i jeden zbiornik – kiedy ułamek ma zmienną w mianowniku

Wyobraź sobie dwie pompy napełniające ten sam zbiornik techniczny. Wydajniejsza pompa A napełnia cały zbiornik samodzielnie w czasie $x$ godzin, więc w ciągu jednej godziny wykonuje $\frac{1}{x}$ całej pracy. Wolniejsza pompa B potrzebuje o $2$ godziny więcej, czyli napełnia zbiornik w czasie $x + 2$ godzin, wykonując w ciągu godziny $\frac{1}{x + 2}$ całej pracy.

Jaką część zbiornika napełnią obie pompy pracujące jednocześnie przez jedną godzinę? Musimy dodać dwa ułamki ze zmienną w mianowniku:

$$
\frac{1}{x} + \frac{1}{x + 2}
$$

Sprawdźmy ten wzór na konkretnym przykładzie liczbowym dla $x = 4$ godziny. Pompa A napełnia w godzinę $\frac{1}{4}$ zbiornika, a pompa B napełnia $\frac{1}{6}$ zbiornika. Razem w godzinę napełniają $\frac{1}{4} + \frac{1}{6}$. Po sprowadzeniu do wspólnego mianownika $12$ otrzymujemy $\frac{3}{12} + \frac{2}{12}$, czyli $\frac{5}{12}$ zbiornika. Zauważ, że nie wolno dodać osobno liczników i mianowników – wynik $\frac{2}{10}$ (czyli $\frac{1}{5}$) byłby mniejszy niż wydajność samej pompy A!

Aby zapisać jeden wspólny wzór działający dla dowolnego dodatniego czasu $x$, sprowadzamy oba ułamki do wspólnego mianownika $x(x + 2)$:

$$
\frac{x + 2}{x(x + 2)} + \frac{x}{x(x + 2)} = \frac{2x + 2}{x(x + 2)}
$$

Sprawdźmy otrzymany wzór dla $x = 4$: licznik wynosi $2 \cdot 4 + 2 = 10$, a mianownik wynosi $4 \cdot 6 = 24$. Ułamek $\frac{10}{24}$ skraca się dokładnie do $\frac{5}{12}$.

Podobne ułamki ze zmienną w mianowniku – nazywane **wyrażeniami wymiernymi** (czyli ilorazami dwóch wielomianów) – pojawiają się przy liczeniu średniej prędkości, oporu równoległych rezystorów w elektronice oraz stężeń roztworów. Ich sprawne upraszczanie otwiera drogę do badania funkcji wymiernych i granic. Na poziomie rozszerzonym mnożymy, dzielimy, dodajemy i odejmujemy ułamki z wielomianami wyższych stopni, trzymając się żelaznej zasady: **najpierw rozkład na czynniki i dziedzina, dopiero potem działania i skracanie**.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia z poziomu podstawowego
prompt: Sprawdź na kartach najważniejsze zasady dotyczące dziedziny oraz rozkładu wielomianów, na których oprzemy dzisiejsze działania.
tabs:
  - label: Dziedzina i zakaz zera
    text: 'Dzielenie przez zero nie ma sensu liczbowego, ponieważ dla $a \neq 0$ równanie $0 \cdot k = a$ jest sprzeczne, a dla $a = 0$ ma nieskończenie wiele rozwiązań. Z dziedziny wyrzucamy każdą liczbę zerującą którykolwiek mianownik.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do dziedziny równań wymiernych
  - label: Wyłączanie przed nawias
    text: 'Zanim spróbujesz trudniejszej metody, sprawdź, czy wszystkie wyrazy licznika lub mianownika mają wspólny czynnik, na przykład $x^2 - 2x = x(x - 2)$ albo $3x + 6 = 3(x + 2)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: Wzory skróconego mnożenia
    text: 'Różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$ oraz kwadraty sumy i różnicy $(a \pm b)^2 = a^2 \pm 2ab + b^2$ pojawiają się w mianownikach niemal każdego zadania z wyrażeń wymiernych.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów 2. stopnia
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W wyrażeniach wymiernych wielomiany stoją w licznikach i mianownikach. Rozkładanie wielomianów na czynniki (wyłączanie przed nawias, wzory 2. i 3. stopnia, postać iloczynowa trójmianu) pozwala jednocześnie wyznaczyć dziedzinę, skrócić ułamek i znaleźć najmniejszy wspólny mianownik.'
```

## Czym jest wyrażenie wymierne i dlaczego skracamy tylko czynniki

```callout
kind: definicja
title: Wyrażenie wymierne i jego dziedzina
text: |
  **Wyrażeniem wymiernym** jednej zmiennej $x$ nazywamy iloraz dwóch wielomianów:

  $$
  W(x) = \frac{P(x)}{Q(x)}
  $$

  w którym wielomian $Q(x)$ stojący w mianowniku nie jest wielomianem zerowym (czyli nie jest stale równy zeru dla każdego $x$).

  **Dziedziną wyrażenia wymiernego** (oznaczaną literą $D$) nazywamy zbiór wszystkich liczb rzeczywistych $x$, dla których wielomian $Q(x)$ przyjmuje wartość różną od zera ($Q(x) \neq 0$). Gdy wyrażenie składa się z wielu ułamków lub zawiera dzielenie, dziedzinę wyznaczamy zawsze z postaci początkowej, przed wykonaniem jakichkolwiek uproszczeń.
```

Zanim skrócimy pierwszy ułamek algebraiczny, rozbrójmy błąd, który potrafi zniszczyć całe rozwiązanie. Dlaczego w ułamku $\frac{x + 3}{x + 5}$ **nie wolno** skreślić litery $x$ z licznika i mianownika, aby zapisać $\frac{3}{5}$? Sprawdźmy na liczbie $x = 1$: ułamek $\frac{1 + 3}{1 + 5}$ wynosi $\frac{4}{6}$, czyli $\frac{2}{3}$, a nie $\frac{3}{5}$.

Skąd w ogóle bierze się prawo skracania ułamków? Wyłącznie z własności mnożenia przez jedynkę. Dla dowolnych wyrażeń z warunkiem $B \neq 0$ oraz $C \neq 0$ możemy rozdzielić iloczyn na dwa ułamki:

$$
\frac{A \cdot C}{B \cdot C} = \frac{A}{B} \cdot \frac{C}{C}
$$

Ponieważ dla niezerowej wartości $C$ ułamek $\frac{C}{C}$ wynosi dokładnie $1$, cały iloczyn redukuje się do:

$$
\frac{A \cdot C}{B \cdot C} = \frac{A}{B}
$$

Widzisz warunek konieczny: wyrażenie $C$ musi być **wspólnym czynnikiem** (mnożyć cały licznik i cały mianownik), a nie **składnikiem sumy** (elementem połączonym znakiem plus lub minus). Jeśli w liczniku lub mianowniku widzisz dodawanie albo odejmowanie, najpierw rozłóż oba wielomiany na iloczyn czynników.

Pamiętaj też o dziedzinie po skróceniu. Liczba wykluczona znika z wykresu na dwa sposoby: skrócony czynnik zostawia pojedynczą lukę („dziurkę”), a czynnik pozostały w mianowniku tworzy **asymptotę pionową** – linię graniczną, wzdłuż której wykres ucieka do nieskończoności. Zobacz tę różnicę na interaktywnym wykresie.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Skrócony ułamek ma dziurkę
caption: 'Wykres wyrażenia po skróceniu. Liczby wyrzucone z dziedziny wyrażenia wyjściowego zostają na wykresie jako puste kółka (dziurki) albo pionowe asymptoty.'
height: 460
params: { tryb: wymierne, przyklad: dziurka, porownaj: false }
controls:
  - id: przyklad
    label: Wyrażenie
    type: choice
    value: dziurka
    options: [{ value: dziurka, label: '(x² − 4)/(x − 2)' }, { value: szesciany, label: '(x³ − 8)/(x² − 4)' }]
  - { id: porownaj, label: 'Pokaż wyrażenie skrócone bez dziurek', type: toggle, value: false }
steps:
  - title: Prosta z dziurką
    text: 'Po skróceniu $\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2}$ zostaje $x + 2$ – prosta. Ale dla $x = 2$ wyjściowy ułamek daje $\frac{0}{0}$, więc w punkcie $(2, 4)$ jest dziurka.'
    focus: dziurki
    state: { przyklad: dziurka, porownaj: false }
  - title: Dwie różne funkcje
    text: 'Fioletowe tło to sama prosta $y = x + 2$ – ona dziurki nie ma. Równość $\frac{x^2 - 4}{x - 2} = x + 2$ zachodzi tylko w dziedzinie $D = \mathbb{R} \setminus \{2\}$.'
    focus: porownanie
    state: { przyklad: dziurka, porownaj: true }
  - title: Dziurka i asymptota
    text: '$\frac{x^3 - 8}{x^2 - 4}$ ma w mianowniku zera $2$ i $-2$. Czynnik $(x - 2)$ się skraca – w $x = 2$ zostaje dziurka. Czynnik $(x + 2)$ zostaje w mianowniku – w $x = -2$ wykres ucieka do nieskończoności.'
    focus: asymptota
    state: { przyklad: szesciany, porownaj: false }
  - title: Dziedzina zostaje do końca
    text: 'Skrócony wzór $\frac{x^2 + 2x + 4}{x + 2}$ dla $x = 2$ dałby $3$, ale wyjściowe wyrażenie w tym miejscu nie istnieje. Dlatego wynik zapisujemy razem z dziedziną $D = \mathbb{R} \setminus \{-2, 2\}$.'
    focus: dziedzina
    state: { przyklad: szesciany, porownaj: false }
parts:
  - id: wzor
    name: Wyrażenie i postać skrócona
    text: 'U góry wyrażenie wyjściowe, obok (w akcencie) – po skróceniu.'
  - id: wykres
    name: Wykres
    text: 'Wykres wyrażenia skróconego, z którego wycięto liczby spoza dziedziny.'
  - id: dziurki
    name: Dziurki
    text: 'Puste kółko: skrócony czynnik zerował się w mianowniku – tej liczby nie ma w dziedzinie.'
  - id: asymptota
    name: Asymptota pionowa
    text: 'Zero mianownika, które się nie skróciło – wartości rosną bez ograniczenia.'
  - id: dziedzina
    name: Dziedzina
    text: 'Liczby wykluczone z wyrażenia wyjściowego.'
  - id: porownanie
    name: Wyrażenie skrócone
    text: 'Ten sam wzór, ale bez dziurek – inna funkcja.'
  - id: os
    name: Układ współrzędnych
    text: 'Prawdziwa skala na obu osiach.'
```

```callout
kind: uwaga
title: Dziedzina z początkowego zapisu obowiązuje także po skróceniu
text: 'Rozważ wyrażenie $\frac{x^2 - 4}{x - 2}$. Po rozłożeniu licznika na $(x - 2)(x + 2)$ i skróceniu czynnika $(x - 2)$ otrzymujemy proste wyrażenie $x + 2$. Czy oba wyrażenia są równe dla każdej liczby rzeczywistej? Nie! Dla $x = 2$ wyrażenie $x + 2$ przyjmuje wartość $4$, natomiast ułamek początkowy $\frac{2^2 - 4}{2 - 2}$ prowadzi do zakazanego zapisu $\frac{0}{0}$. Równość $\frac{x^2 - 4}{x - 2} = x + 2$ zachodzi wyłącznie w dziedzinie $D = \mathbb{R} \setminus \{2\}$.'
```

Prześledźmy skracanie wyrażenia, w którym przydaje się znany już z poprzedniej lekcji wzór na różnicę sześcianów.

```derivation
title: 'Przykład 1: Dziedzina i skracanie'
intro: 'Wyznaczamy dziedzinę i upraszczamy wyrażenie $\frac{x^3 - 8}{x^2 - 4}$.'
idea: 'Skracać wolno tylko wspólny **czynnik** licznika i mianownika, bo $\frac{A \cdot C}{B \cdot C} = \frac{A}{B} \cdot \frac{C}{C}$, a $\frac{C}{C} = 1$ tylko dla $C \neq 0$. Dlatego rozkładamy oba wielomiany na czynniki, a z wyjściowego mianownika wyznaczamy dziedzinę – ona gwarantuje, że skracany czynnik nie jest zerem.'
parts:
  - label: 'Dziedzina'
    task: 'x^2 - 4 \neq 0'
    steps:
      - eq: 'x^2 - 4 \neq 0'
        op: 'Rozkładamy ze wzoru $a^2 - b^2 = (a - b)(a + b)$'
        why: 'Z postaci iloczynowej od razu widać, kiedy mianownik jest zerem.'
      - eq: '(x - 2)(x + 2) \neq 0'
        op: 'Żaden czynnik nie może być zerem'
        why: 'Iloczyn jest równy zeru dokładnie wtedy, gdy zeruje się któryś czynnik. Musi więc być $x - 2 \neq 0$ oraz $x + 2 \neq 0$, czyli $x \neq 2$ i $x \neq -2$.'
    final: 'D = \mathbb{R} \setminus \{-2, 2\}'
  - label: 'Uproszczenie'
    task: '\frac{x^3 - 8}{x^2 - 4}'
    steps:
      - eq: '\frac{x^3 - 8}{x^2 - 4}'
        op: 'Licznik rozkładamy ze wzoru na różnicę sześcianów, mianownik – na różnicę kwadratów'
        why: '$x^3 - 8 = x^3 - 2^3$, a $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, więc $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$. Dopiero iloczyny na górze i na dole pozwalają cokolwiek skrócić.'
      - eq: '\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)}'
        op: 'Skracamy wspólny czynnik $(x - 2)$'
        why: 'W dziedzinie $x \neq 2$, więc $(x - 2) \neq 0$ i $\frac{x - 2}{x - 2} = 1$. Dzielimy licznik i mianownik przez ten sam niezerowy czynnik – wartość ułamka się nie zmienia.'
    final: '\frac{x^3 - 8}{x^2 - 4} = \frac{x^2 + 2x + 4}{x + 2}'
result: 'Równość zachodzi dla $x \in \mathbb{R} \setminus \{-2, 2\}$ – mimo skrócenia $(x - 2)$ liczba $2$ nadal jest wykluczona, bo dziedzinę bierzemy z wyjściowego zapisu. Test dla $x = 3$: wyjściowe wyrażenie daje $\frac{27 - 8}{9 - 4} = \frac{19}{5}$, a postać uproszczona $\frac{9 + 6 + 4}{3 + 2} = \frac{19}{5}$.'
```

## Mnożenie i dzielenie wyrażeń wymiernych – pułapka licznika dzielnika

Mnożenie wyrażeń wymiernych przebiega dokładnie tak samo jak mnożenie zwykłych ułamków: mnożymy licznik przez licznik oraz mianownik przez mianownik.

$$
\frac{A(x)}{B(x)} \cdot \frac{C(x)}{D(x)} = \frac{A(x) \cdot C(x)}{B(x) \cdot D(x)} \qquad \text{dla } B(x) \neq 0 \text{ oraz } D(x) \neq 0
$$

Złota zasada praktyczna: **nigdy nie wymnażaj liczników ani mianowników na początku!** Jeśli najpierw rozłożysz wszystkie cztery wielomiany na czynniki, skrócisz wspólne nawiasy w kilka sekund i unikniesz rachunków na wielomianach czwartego lub piątego stopnia.

Przy **dzieleniu** wyrażeń wymiernych mnożymy pierwszy ułamek przez **odwrotność** drugiego ułamka (czyli ułamek z zamienionym licznikiem i mianownikiem):

$$
\frac{A(x)}{B(x)} : \frac{C(x)}{D(x)} = \frac{A(x)}{B(x)} \cdot \frac{D(x)}{C(x)} \qquad \text{dla } B(x) \neq 0,\; D(x) \neq 0 \text{ oraz } C(x) \neq 0
$$

Właśnie w tym miejscu kryje się najczęstsza pułapka maturalna. Jakie wielomiany muszą być różne od zera w ilorazie $\frac{A(x)}{B(x)} : \frac{C(x)}{D(x)}$?

1. Mianownik pierwszego ułamka: $B(x) \neq 0$, aby istniał pierwszy ułamek.
2. Mianownik drugiego ułamka: $D(x) \neq 0$, aby istniał drugi ułamek.
3. **Licznik drugiego ułamka: $C(x) \neq 0$!** Dlaczego? Ponieważ gdyby wielomian $C(x)$ przyjął wartość $0$, cały ułamek dzielnika $\frac{C(x)}{D(x)}$ stałby się równy zeru, a przez zero dzielić nie wolno. Widać to także po odwróceniu dzielnika: wielomian $C(x)$ trafia wtedy bezpośrednio do mianownika iloczynu!

```callout
kind: zapamietaj
title: Trzy warunki dziedziny przy dzieleniu wyrażeń wymiernych
text: 'Wyznaczając dziedzinę ilorazu $\frac{A(x)}{B(x)} : \frac{C(x)}{D(x)}$, zapisz zawsze **trzy** założenia: $B(x) \neq 0$, $D(x) \neq 0$ oraz $C(x) \neq 0$. Jedynie licznik $A(x)$ pierwszego ułamka może przyjmować wartość zero.'
```

Zobaczmy całą procedurę na przykładzie ilorazu dwóch ułamków z wielomianami kwadratowymi.

```derivation
title: 'Przykład 2: Dzielenie z pełną kontrolą dziedziny'
intro: 'Wyznaczamy dziedzinę i upraszczamy iloraz $\frac{x^2 - 9}{x^2 + 2x} : \frac{x^2 - 6x + 9}{x^2 - 4}$.'
idea: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność – jak $\frac{1}{2} : \frac{3}{4} = \frac{1}{2} \cdot \frac{4}{3}$. Po odwróceniu licznik dzielnika trafia do mianownika, więc w dziedzinie różne od zera muszą być oba mianowniki **i** licznik dzielnika. Wszystkie cztery wielomiany rozkładamy na czynniki – posłużą i do dziedziny, i do skracania.'
parts:
  - label: 'Dziedzina'
    task: 'x^2 + 2x \neq 0,\ \ x^2 - 4 \neq 0,\ \ x^2 - 6x + 9 \neq 0'
    steps:
      - eq: 'x^2 + 2x \neq 0, \quad x^2 - 4 \neq 0, \quad x^2 - 6x + 9 \neq 0'
        op: 'Rozkładamy każdy wielomian na czynniki'
        why: 'Z $x^2 + 2x$ wyłączamy $x$ przed nawias, $x^2 - 4$ to różnica kwadratów, a $x^2 - 6x + 9$ to kwadrat różnicy $(x - 3)^2$.'
      - eq: 'x(x + 2) \neq 0, \quad (x - 2)(x + 2) \neq 0, \quad (x - 3)^2 \neq 0'
        op: 'Wykluczamy zera wszystkich czynników'
        why: 'Iloczyn jest zerem, gdy zeruje się któryś czynnik. Z pierwszego warunku odpadają $0$ i $-2$, z drugiego $2$ i $-2$, z trzeciego $3$.'
    final: 'D = \mathbb{R} \setminus \{-2, 0, 2, 3\}'
  - label: 'Uproszczenie'
    task: '\frac{x^2 - 9}{x^2 + 2x} : \frac{x^2 - 6x + 9}{x^2 - 4}'
    steps:
      - eq: '\frac{x^2 - 9}{x^2 + 2x} : \frac{x^2 - 6x + 9}{x^2 - 4}'
        op: 'Rozkładamy wszystkie cztery wielomiany na czynniki'
        why: '$x^2 - 9 = (x - 3)(x + 3)$ to różnica kwadratów; pozostałe rozkłady mamy z wyznaczania dziedziny.'
      - eq: '\frac{(x - 3)(x + 3)}{x(x + 2)} : \frac{(x - 3)^2}{(x - 2)(x + 2)}'
        op: 'Zamieniamy dzielenie na mnożenie przez odwrotność'
        why: 'W dziedzinie dzielnik nie jest zerem, więc ma odwrotność: licznik i mianownik zamieniają się miejscami.'
      - eq: '\frac{(x - 3)(x + 3)}{x(x + 2)} \cdot \frac{(x - 2)(x + 2)}{(x - 3)^2}'
        op: 'Skracamy $(x + 2)$ oraz jeden czynnik $(x - 3)$'
        why: 'W dziedzinie $x \neq -2$ i $x \neq 3$, więc oba czynniki są niezerowe. $(x - 3)^2 = (x - 3)(x - 3)$ – skracamy jeden z nich, drugi zostaje w mianowniku.'
    final: '\frac{x^2 - 9}{x^2 + 2x} : \frac{x^2 - 6x + 9}{x^2 - 4} = \frac{(x + 3)(x - 2)}{x(x - 3)}'
result: 'Równość zachodzi dla $x \in \mathbb{R} \setminus \{-2, 0, 2, 3\}$. Test dla $x = 5$: wyjściowo $\frac{16}{35} : \frac{4}{21} = \frac{16}{35} \cdot \frac{21}{4} = \frac{12}{5}$, a uproszczony wzór daje $\frac{8 \cdot 3}{5 \cdot 2} = \frac{12}{5}$.'
```

## Dodawanie i odejmowanie – najmniejszy wspólny mianownik i pułapka minusa

Jak dodajesz zwykłe ułamki liczbowe $\frac{1}{12} + \frac{1}{18}$? Z pewnością nie mnożysz $12 \cdot 18 = 216$, tylko rozkładasz oba mianowniki na czynniki pierwsze: $12 = 2^2 \cdot 3$ oraz $18 = 2 \cdot 3^2$. Następnie budujesz **najmniejszą wspólną wielokrotność**, biorąc każdy czynnik w najwyższej występującej potędze: $2^2 \cdot 3^2 = 36$.

Dokładnie tak samo szukamy **najmniejszego wspólnego mianownika** dla wyrażeń wymiernych! Jeśli jeden mianownik to $x^2 - 1$ (czyli $(x - 1)(x + 1)$), a drugi mianownik to $x^2 - x$ (czyli $x(x - 1)$), to wspólny czynnik $(x - 1)$ wpisujemy do wspólnego mianownika **tylko raz**. Wspólnym mianownikiem jest iloczyn $x(x - 1)(x + 1)$ stopnia trzeciego, a nie monstrualny iloczyn $(x^2 - 1)(x^2 - x)$ stopnia czwartego.

```recap
title: Szybkie przypomnienie przed dodawaniem i odejmowaniem ułamków
prompt: Dwie drobne umiejętności z poziomu podstawowego decydują o tym, czy unikniesz błędów znakowych i rozłożysz wynikowy licznik.
tabs:
  - label: Minus przed ułamkiem jak nawias
    text: 'Kreska ułamkowa działa jak niewidzialny nawias wokół całego licznika. Gdy odejmujesz ułamek o pewnym mianowniku $M$, na przykład $\frac{2x + 2}{M}$, znak minus zmienia znak **każdego** wyrazu w liczniku: $-(2x + 2) = -2x - 2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do nawiasów i kolejności działań
  - label: Postać iloczynowa trójmianu
    text: 'Gdy po redukcji w liczniku lub mianowniku otrzymasz trójmian $ax^2 + bx + c$ o nieujemnym wyróżniku $\Delta$, zapisz ten trójmian jako $a(x - x_1)(x - x_2)$. Taki rozkład często odsłania czynnik do skrócenia!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do postaci iloczynowej trójmianu
  - label: Jak to się łączy z odejmowaniem ułamków?
    text: 'W odejmowaniu wyrażeń wymiernych najczęstszy błąd to zła zmiana znaków po minusie w liczniku. Druga pułapka to brak rozkładu wynikowego licznika na czynniki, który mógłby odsłonić końcowe skrócenie.'
```

Warto znać jeszcze jeden drobny, ale niezwykle przydatny trik na mianowniki różniące się jedynie kolejnością odejmowania, takie jak $(x - 3)$ oraz $(3 - x)$. Ponieważ $3 - x = -(x - 3)$, zachodzi równość:

$$
\frac{A}{3 - x} = -\frac{A}{x - 3} \qquad \text{dla } x \neq 3
$$

Wyłączenie znaku minus przed ułamek natychmiast ujednolica oba mianowniki bez konieczności tworzenia sztucznego iloczynu $(x - 3)(3 - x)$.

Prześledź pełny przykład odejmowania ułamków o różnych mianownikach, w którym na końcu następuje niespodziewane skrócenie.

```derivation
title: 'Przykład 3: Odejmowanie ze skróceniem na końcu'
intro: 'Wyznaczamy dziedzinę i wykonujemy odejmowanie $\frac{x + 3}{x^2 - 1} - \frac{2}{x^2 - x}$.'
idea: 'Ułamki odejmujemy po sprowadzeniu do wspólnego mianownika – jak przy $\frac{1}{12} + \frac{1}{18}$: rozkładamy mianowniki na czynniki i każdy czynnik bierzemy raz, w najwyższej potędze. Mianownik zostawiamy w postaci iloczynu, a na końcu rozkładamy licznik – może odsłonić czynnik do skrócenia.'
parts:
  - label: 'Dziedzina'
    task: 'x^2 - 1 \neq 0,\ \ x^2 - x \neq 0'
    steps:
      - eq: 'x^2 - 1 \neq 0, \quad x^2 - x \neq 0'
        op: 'Rozkładamy oba mianowniki na czynniki'
        why: '$x^2 - 1$ to różnica kwadratów, a z $x^2 - x$ wyłączamy $x$ przed nawias.'
      - eq: '(x - 1)(x + 1) \neq 0, \quad x(x - 1) \neq 0'
        op: 'Wykluczamy zera czynników: $1$, $-1$ i $0$'
    final: 'D = \mathbb{R} \setminus \{-1, 0, 1\}'
  - label: 'Odejmowanie'
    task: '\frac{x + 3}{x^2 - 1} - \frac{2}{x^2 - x}'
    steps:
      - eq: '\frac{x + 3}{x^2 - 1} - \frac{2}{x^2 - x}'
        op: 'Rozkładamy mianowniki na czynniki'
      - eq: '\frac{x + 3}{(x - 1)(x + 1)} - \frac{2}{x(x - 1)}'
        op: 'Rozszerzamy oba ułamki do wspólnego mianownika $x(x - 1)(x + 1)$'
        why: 'Czynnik $(x - 1)$ jest w obu mianownikach, więc we wspólnym bierzemy go raz. Pierwszemu ułamkowi brakuje czynnika $x$, drugiemu – $(x + 1)$. Mnożymy przez nie licznik i mianownik, czyli mnożymy ułamek przez $1$.'
      - eq: '\frac{x(x + 3)}{x(x - 1)(x + 1)} - \frac{2(x + 1)}{x(x - 1)(x + 1)}'
        op: 'Zapisujemy różnicę na jednej kresce, drugi licznik w nawiasie'
        why: 'Kreska ułamkowa działa jak nawias wokół całego licznika. Minus odejmuje cały iloczyn $2(x + 1)$ – bez nawiasu łatwo napisać $-2x + 2$ zamiast $-2x - 2$.'
      - eq: '\frac{x(x + 3) - 2(x + 1)}{x(x - 1)(x + 1)}'
        op: 'Wymnażamy nawiasy w liczniku'
        why: 'Wymnażamy tylko licznik. Mianownik zostaje w postaci iloczynu, żeby było widać, co da się później skrócić.'
      - eq: '\frac{x^2 + 3x - 2x - 2}{x(x - 1)(x + 1)}'
        op: 'Łączymy wyrazy podobne: $3x - 2x = x$'
      - eq: '\frac{x^2 + x - 2}{x(x - 1)(x + 1)}'
        op: 'Rozkładamy licznik na czynniki'
        why: 'Dla $x^2 + x - 2$ mamy $\Delta = 1 + 8 = 9$, więc pierwiastki to $\frac{-1 - 3}{2} = -2$ i $\frac{-1 + 3}{2} = 1$, czyli $x^2 + x - 2 = (x - 1)(x + 2)$. Rozkład odsłania czynnik $(x - 1)$, który jest też w mianowniku.'
      - eq: '\frac{(x - 1)(x + 2)}{x(x - 1)(x + 1)}'
        op: 'Skracamy czynnik $(x - 1)$'
        why: 'Liczba $1$ nie należy do dziedziny, więc $(x - 1) \neq 0$ i wolno przez ten czynnik podzielić licznik i mianownik.'
    final: '\frac{x + 3}{x^2 - 1} - \frac{2}{x^2 - x} = \frac{x + 2}{x(x + 1)}'
result: 'Równość zachodzi dla $x \in \mathbb{R} \setminus \{-1, 0, 1\}$. Test dla $x = 2$: wyjściowo $\frac{5}{3} - \frac{2}{2} = \frac{5}{3} - 1 = \frac{2}{3}$, a uproszczony wynik daje $\frac{4}{6} = \frac{2}{3}$.'
```

Porównaj teraz na wykresie oba rozwiązane przykłady (dzielenie z przykładu 2 i odejmowanie z przykładu 3), zwracając uwagę na dziurki i asymptoty wynikające z dziedziny.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Skąd biorą się dziurki w dzieleniu i odejmowaniu
caption: 'Wykres wyniku z przykładu 2 i przykładu 3 po skróceniu. Pod wykresem dziedzina i źródło każdej wykluczonej liczby; na różowo – licznik dzielnika.'
height: 480
params: { tryb: wymierne, przyklad: dzielenie, porownaj: false }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: dzielenie
    options: [{ value: dzielenie, label: 'przykład 2 (dzielenie)' }, { value: odejmowanie, label: 'przykład 3 (odejmowanie)' }]
  - { id: porownaj, label: 'Pokaż wyrażenie skrócone bez dziurek', type: toggle, value: false }
steps:
  - title: Cztery wykluczone liczby
    text: 'Mianowniki $x(x + 2)$ i $(x - 2)(x + 2)$ wyrzucają $0$, $-2$ i $2$. Licznik dzielnika $(x - 3)^2$ wyrzuca $3$ – po odwróceniu dzielnika trafia do mianownika.'
    focus: dziedzina
    state: { przyklad: dzielenie, porownaj: false }
  - title: Asymptoty w 0 i 3
    text: 'Po skróceniu zostaje $\frac{(x + 3)(x - 2)}{x(x - 3)}$. Zera mianownika $0$ i $3$ to asymptoty pionowe.'
    focus: asymptota
    state: { przyklad: dzielenie, porownaj: false }
  - title: Fałszywe miejsce zerowe
    text: 'Skrócony wzór zeruje się dla $x = 2$, ale $2$ nie należy do dziedziny – na osi $OX$ jest dziurka, nie miejsce zerowe. Druga dziurka: $x = -2$.'
    focus: dziurki
    state: { przyklad: dzielenie, porownaj: false }
  - title: Przykład 3
    text: 'Różnica $\frac{x + 3}{x^2 - 1} - \frac{2}{x^2 - x}$ upraszcza się do $\frac{x + 2}{x(x + 1)}$. Skrócony czynnik $(x - 1)$ zostawia dziurkę w $x = 1$.'
    focus: dziurki
    state: { przyklad: odejmowanie, porownaj: false }
parts:
  - id: wzor
    name: Wyrażenie i postać skrócona
    text: 'U góry wyrażenie wyjściowe, obok (w akcencie) – wynik po skróceniu.'
  - id: dziedzina
    name: Dziedzina i jej źródła
    text: 'Każda wykluczona liczba z podpisem, skąd pochodzi.'
  - id: asymptota
    name: Asymptoty pionowe
    text: 'Zera mianownika wyniku.'
  - id: dziurki
    name: Dziurki
    text: 'Wykluczone liczby, w których skrócony wzór ma wartość.'
  - id: wykres
    name: Wykres
    text: 'Wykres wyniku po skróceniu, w prawdziwej skali.'
```

```steps
title: Pięć żelaznych kroków przy każdym działaniu na wyrażeniach wymiernych
steps:
  - icon: 1
    title: Rozłóż wszystkie wielomiany na czynniki
    text: 'Zastosuj wyłączanie przed nawias, wzory skróconego mnożenia lub postać iloczynową trójmianu w każdym mianowniku (a przy mnożeniu i dzieleniu – także w licznikach).'
  - icon: 2
    title: Zapisz dziedzinę przed jakimkolwiek uproszczeniem
    text: 'Wyklucz z $\mathbb{R}$ zera wszystkich mianowników, a w przypadku dzielenia także zera licznika dzielnika. Ta dziedzina obowiązuje do samego końca zadania.'
  - icon: 3
    title: Dobierz właściwą operację na ułamkach
    text: 'Przy dzieleniu pomnóż przez odwrotność dzielnika i skracaj przed mnożeniem. Przy dodawaniu i odejmowaniu zbuduj najmniejszy wspólny mianownik w postaci iloczynowej.'
  - icon: 4
    title: Uprość licznik i pilnuj znaku minus
    text: 'Wymnażaj wyłącznie licznik, zawsze stawiając nawias po znaku minus. Mianownik zostawiaj w postaci iloczynowej – dzięki temu od razu zobaczysz możliwe skrócenia.'
  - icon: 5
    title: Sprawdź końcowe skracanie i zrób test liczbowy
    text: 'Rozłóż uproszczony licznik na czynniki. Jeśli pojawi się czynnik obecny w mianowniku, skróć ten wspólny czynnik. Na koniec wstaw jedną prostą liczbę z dziedziny do wersji początkowej i końcowej, aby zweryfikować wynik.'
done: Schemat gotowy do użycia!
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Dzielenie wyrażeń wymiernych
prompt: 'Wyznacz dziedzinę i doprowadź wyrażenie $\frac{x^2 - 2x}{x^2 - 1} : \frac{x^2 - 4x + 4}{x + 1}$ do najprostszej postaci.'
hint: 'Rozłóż wszystkie trzy wielomiany kwadratowe na czynniki i pamiętaj o trzecim warunku dziedziny: licznik dzielnika musi być różny od zera.'
idea: 'Dzielenie zamieniamy na mnożenie przez odwrotność, więc w dziedzinie wykluczamy zera obu mianowników i licznika dzielnika – po odwróceniu trafi on do mianownika. Wszystkie wielomiany rozkładamy na czynniki i skracamy dopiero w postaci iloczynowej.'
parts:
  - label: 'Dziedzina'
    task: 'x^2 - 1 \neq 0,\ \ x + 1 \neq 0,\ \ x^2 - 4x + 4 \neq 0'
    steps:
      - eq: 'x^2 - 1 \neq 0, \quad x + 1 \neq 0, \quad x^2 - 4x + 4 \neq 0'
        op: 'Rozkładamy na czynniki'
        why: '$x^2 - 1$ to różnica kwadratów, a $x^2 - 4x + 4$ to kwadrat różnicy $(x - 2)^2$.'
      - eq: '(x - 1)(x + 1) \neq 0, \quad x + 1 \neq 0, \quad (x - 2)^2 \neq 0'
        op: 'Wykluczamy zera czynników: $1$, $-1$ i $2$'
    final: 'D = \mathbb{R} \setminus \{-1, 1, 2\}'
  - label: 'Uproszczenie'
    task: '\frac{x^2 - 2x}{x^2 - 1} : \frac{x^2 - 4x + 4}{x + 1}'
    steps:
      - eq: '\frac{x^2 - 2x}{x^2 - 1} : \frac{x^2 - 4x + 4}{x + 1}'
        op: 'Rozkładamy wielomiany na czynniki'
        why: 'Z $x^2 - 2x$ wyłączamy $x$ przed nawias: $x(x - 2)$. Pozostałe rozkłady mamy z dziedziny.'
      - eq: '\frac{x(x - 2)}{(x - 1)(x + 1)} : \frac{(x - 2)^2}{x + 1}'
        op: 'Zamieniamy dzielenie na mnożenie przez odwrotność'
        why: 'W dziedzinie drugi ułamek jest określony i różny od zera, więc ma odwrotność.'
      - eq: '\frac{x(x - 2)}{(x - 1)(x + 1)} \cdot \frac{x + 1}{(x - 2)^2}'
        op: 'Skracamy $(x + 1)$ oraz jeden czynnik $(x - 2)$'
        why: 'W dziedzinie $x \neq -1$ i $x \neq 2$, więc oba czynniki są niezerowe. Z $(x - 2)^2$ w mianowniku zostaje jedno $(x - 2)$.'
    final: '\frac{x^2 - 2x}{x^2 - 1} : \frac{x^2 - 4x + 4}{x + 1} = \frac{x}{(x - 1)(x - 2)}'
```

```reveal
title: Zadanie 2 – Przeciwne znaki w mianownikach i wspólny mianownik
prompt: 'Wyznacz dziedzinę i wykonaj działania: $\frac{3}{x - 2} + \frac{1}{2 - x} - \frac{4}{x^2 - 4}$.'
hint: 'Zauważ, że mianownik $2 - x$ to liczba przeciwna do $x - 2$. Po zamianie znaku pierwsze dwa ułamki połączysz od razu bez rozszerzania.'
idea: 'Mianownik $2 - x$ to liczba przeciwna do $x - 2$, bo $2 - x = -(x - 2)$. Minus wyłączamy przed ułamek – wtedy dwa pierwsze ułamki mają ten sam mianownik. Wspólnym mianownikiem wszystkich trzech jest $(x - 2)(x + 2)$, czyli rozłożone $x^2 - 4$.'
parts:
  - label: 'Dziedzina'
    task: 'x - 2 \neq 0,\ \ 2 - x \neq 0,\ \ x^2 - 4 \neq 0'
    steps:
      - eq: 'x - 2 \neq 0, \quad 2 - x \neq 0, \quad x^2 - 4 \neq 0'
        op: 'Rozkładamy $x^2 - 4$ na czynniki'
        why: 'Różnica kwadratów: $x^2 - 4 = (x - 2)(x + 2)$. Iloczyn jest zerem, gdy zeruje się któryś czynnik.'
      - eq: 'x - 2 \neq 0, \quad 2 - x \neq 0, \quad (x - 2)(x + 2) \neq 0'
        op: 'Odczytujemy wykluczone liczby: $2$ i $-2$'
        why: 'Dwa pierwsze warunki to ten sam warunek $x \neq 2$, bo $2 - x = -(x - 2)$.'
    final: 'D = \mathbb{R} \setminus \{-2, 2\}'
  - label: 'Działania'
    task: '\frac{3}{x - 2} + \frac{1}{2 - x} - \frac{4}{x^2 - 4}'
    steps:
      - eq: '\frac{3}{x - 2} + \frac{1}{2 - x} - \frac{4}{x^2 - 4}'
        op: 'Zamieniamy $\frac{1}{2 - x}$ na $-\frac{1}{x - 2}$ i rozkładamy $x^2 - 4$'
        why: 'Skoro $2 - x = -(x - 2)$, to $\frac{1}{2 - x} = \frac{1}{-(x - 2)} = -\frac{1}{x - 2}$: podzielić przez $-1$ to to samo, co pomnożyć przez $-1$, więc minus z mianownika przechodzi przed ułamek.'
      - eq: '\frac{3}{x - 2} - \frac{1}{x - 2} - \frac{4}{(x - 2)(x + 2)}'
        op: 'Odejmujemy dwa pierwsze ułamki'
        why: 'Mają ten sam mianownik, więc odejmujemy same liczniki: $3 - 1 = 2$.'
      - eq: '\frac{2}{x - 2} - \frac{4}{(x - 2)(x + 2)}'
        op: 'Rozszerzamy pierwszy ułamek przez $(x + 2)$'
        why: 'Wspólny mianownik to $(x - 2)(x + 2)$ – pierwszemu ułamkowi brakuje tylko czynnika $(x + 2)$. Mnożymy przez niego licznik i mianownik, czyli mnożymy ułamek przez $1$; drugi ułamek zostaje bez zmian.'
      - eq: '\frac{2(x + 2) - 4}{(x - 2)(x + 2)}'
        op: 'Wymnażamy $2(x + 2) = 2x + 4$'
      - eq: '\frac{2x + 4 - 4}{(x - 2)(x + 2)}'
        op: 'Redukujemy $4 - 4 = 0$'
    final: '\frac{3}{x - 2} + \frac{1}{2 - x} - \frac{4}{x^2 - 4} = \frac{2x}{(x - 2)(x + 2)}'
result: 'Wynik dla $x \in \mathbb{R} \setminus \{-2, 2\}$ można też zapisać jako $\frac{2x}{x^2 - 4}$.'
```

```reveal
title: Zadanie 3 – Wyrażenie złożone łączące odejmowanie, mnożenie i różnicę sześcianów
prompt: 'Wyznacz dziedzinę i uprość wyrażenie $\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right) \cdot \frac{x^3 - 1}{2x}$.'
hint: 'Wykonaj najpierw odejmowanie w nawiasie, a w drugim ułamku rozłóż licznik $x^3 - 1$ ze wzoru na różnicę sześcianów.'
idea: 'Kolejność działań jak w liczbach: najpierw odejmowanie w nawiasie (wspólny mianownik), potem mnożenie. Licznik $x^3 - 1$ rozkładamy ze wzoru na różnicę sześcianów – odsłoni czynnik $(x - 1)$ do skrócenia.'
parts:
  - label: 'Dziedzina'
    task: 'x - 1 \neq 0,\ \ x + 1 \neq 0,\ \ 2x \neq 0'
    steps:
      - eq: 'x - 1 \neq 0, \quad x + 1 \neq 0, \quad 2x \neq 0'
        op: 'Wykluczamy zera trzech mianowników: $1$, $-1$ i $0$'
    final: 'D = \mathbb{R} \setminus \{-1, 0, 1\}'
  - label: 'Uproszczenie'
    task: '\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right) \cdot \frac{x^3 - 1}{2x}'
    steps:
      - eq: '\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right) \cdot \frac{x^3 - 1}{2x}'
        op: 'Sprowadzamy ułamki w nawiasie do wspólnego mianownika $(x - 1)(x + 1)$'
        why: 'Pierwszy ułamek rozszerzamy przez $(x + 1)$, drugi przez $(x - 1)$. Różnicę zapisujemy na jednej kresce, każdy licznik w nawiasie – kreska działa jak nawias.'
      - eq: '\frac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} \cdot \frac{x^3 - 1}{2x}'
        op: 'Opuszczamy nawiasy w pierwszym liczniku'
        why: 'Minus przed $(x - 1)$ zmienia znaki obu wyrazów: $x + 1 - x + 1 = 2$.'
      - eq: '\frac{2}{(x - 1)(x + 1)} \cdot \frac{x^3 - 1}{2x}'
        op: 'Rozkładamy $x^3 - 1$ ze wzoru na różnicę sześcianów'
        why: '$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, więc $x^3 - 1 = (x - 1)(x^2 + x + 1)$. Rozkład odsłania czynnik $(x - 1)$, który jest też w mianowniku.'
      - eq: '\frac{2}{(x - 1)(x + 1)} \cdot \frac{(x - 1)(x^2 + x + 1)}{2x}'
        op: 'Skracamy czynniki $2$ oraz $(x - 1)$'
        why: 'Iloczyn dwóch ułamków to jeden ułamek z iloczynem liczników i iloczynem mianowników, więc licznik jednego wolno skracać z mianownikiem drugiego. Czynnik $2$ jest niezerowy, a $(x - 1) \neq 0$, bo $1 \notin D$.'
    final: '\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right) \cdot \frac{x^3 - 1}{2x} = \frac{x^2 + x + 1}{x(x + 1)}'
```

## Sprawdź się

```quiz
title: Sprawdź, czy panujesz nad dziedziną i działaniami na wyrażeniach wymiernych
questions:
  - question: 'Jaka jest dziedzina wyrażenia wymiernego $\frac{x + 1}{x - 2} : \frac{x - 5}{x + 3}$?'
    options:
      - text: '$\mathbb{R} \setminus \{-3, 2\}$'
        feedback: 'Pamiętaj o trzecim warunku dzielenia: dla $x = 5$ drugi ułamek przyjmuje wartość $0$, a przez zero nie wolno dzielić.'
      - text: '$\mathbb{R} \setminus \{-3, 2, 5\}$'
        correct: true
      - text: '$\mathbb{R} \setminus \{-3, -1, 2, 5\}$'
        feedback: 'Liczba $x = -1$ zeruje wyłącznie licznik pierwszego ułamka, a zero w liczniku dzielnej jest w pełni dozwolone.'
      - text: '$\mathbb{R} \setminus \{2, 5\}$'
        feedback: 'Dla $x = -3$ zeruje się mianownik drugiego ułamka $(x + 3)$, więc liczba $-3$ także musi zostać wykluczona.'
    explanation: |
      W ilorazie ułamków algebraicznych wymagamy, aby oba mianowniki oraz licznik dzielnika były różne od zera:

      $$
      x - 2 \neq 0, \qquad x + 3 \neq 0, \qquad x - 5 \neq 0
      $$

      Otrzymujemy warunki $x \neq 2$, $x \neq -3$ oraz $x \neq 5$, zatem:

      $$
      D = \mathbb{R} \setminus \{-3, 2, 5\}
      $$
  - question: 'Które z poniższych skróceń jest poprawne (w dziedzinie lewej strony równości)?'
    options:
      - text: '$\frac{x + 4}{x + 2} = 2$'
        feedback: 'Nie wolno skracać składników sumy – dla $x = 0$ lewa strona wynosi $2$, ale już dla $x = 2$ lewa strona wynosi $\frac{6}{4} = 1{,}5$.'
      - text: '$\frac{x^2 + 9}{x + 3} = x + 3$'
        feedback: 'Kwadrat sumy $(x + 3)^2$ wynosi $x^2 + 6x + 9$, a nie $x^2 + 9$. Sprawdź na przykład dla $x = 1$: lewa strona wynosi $\frac{10}{4} = 2{,}5$, podczas gdy prawa daje $4$.'
      - text: '$\frac{x - 3}{3 - x} = 1$'
        feedback: 'Wyrażenia $x - 3$ oraz $3 - x$ są liczbami przeciwnymi, więc dla $x \neq 3$ ich iloraz wynosi $-1$, a nie $1$.'
      - text: '$\frac{x^2 - 9}{x^2 - 3x} = \frac{x + 3}{x}$'
        correct: true
    explanation: |
      Rozkładamy licznik i mianownik czwartego ułamka na czynniki:

      $$
      \frac{x^2 - 9}{x^2 - 3x} = \frac{(x - 3)(x + 3)}{x(x - 3)}
      $$

      W dziedzinie $D = \mathbb{R} \setminus \{0, 3\}$ czynnik $(x - 3)$ jest niezerowy, więc po jego skróceniu otrzymujemy:

      $$
      \frac{x + 3}{x}
      $$
  - question: 'Jaki jest najmniejszy wspólny mianownik wyrażeń $\frac{1}{x^2 - 9}$ oraz $\frac{1}{x^2 - 6x + 9}$?'
    options:
      - text: '$(x - 3)^2(x + 3)$'
        correct: true
      - text: '$(x - 3)(x + 3)$'
        feedback: 'Drugi mianownik to $(x - 3)^2$, więc czynnik $(x - 3)$ musi wystąpić we wspólnym mianowniku w drugiej potędze.'
      - text: '$(x - 3)^3(x + 3)$'
        feedback: 'Wspólny czynnik $(x - 3)$ bierzemy w najwyższej występującej potędze (drugiej), nie sumujemy wykładników obu mianowników.'
      - text: '$(x - 3)(x + 3)^2$'
        feedback: 'W drugim mianowniku $x^2 - 6x + 9 = (x - 3)^2$ w drugiej potędze stoi czynnik $(x - 3)$, a nie $(x + 3)$.'
    explanation: |
      Rozkładamy oba mianowniki na czynniki:

      $$
      x^2 - 9 = (x - 3)(x + 3)
      $$

      $$
      x^2 - 6x + 9 = (x - 3)^2
      $$

      Wybieramy każdy czynnik w najwyższej potędze, w jakiej się pojawia, co daje najmniejszy wspólny mianownik:

      $$
      (x - 3)^2(x + 3)
      $$
  - question: 'Jaki wynik daje odejmowanie $\frac{2x + 1}{x - 4} - \frac{x - 3}{x - 4}$ dla $x \neq 4$?'
    options:
      - text: '$\frac{x - 2}{x - 4}$'
        feedback: 'Znak minus przed drugim ułamkiem zmienia znak liczby $-3$ na $+3$, więc $1 - (-3) = 4$, a nie $-2$.'
      - text: '$\frac{3x - 2}{x - 4}$'
        feedback: 'Między ułamkami stoi znak odejmowania, więc w liczniku obliczamy $2x - x = x$, a nie $2x + x$.'
      - text: '$\frac{x + 4}{x - 4}$'
        correct: true
      - text: '$\frac{x + 4}{(x - 4)^2}$'
        feedback: 'Gdy odejmujemy ułamki o wspólnym mianowniku, mianownik pozostaje bez zmian i nie podnosimy mianownika do kwadratu.'
    explanation: |
      Oba ułamki mają ten sam mianownik $(x - 4)$, więc zapisujemy różnicę na jednej kresce ułamkowej z nawiasem wokół drugiego licznika:

      $$
      \frac{(2x + 1) - (x - 3)}{x - 4}
      $$

      Opuszczamy nawiasy, zmieniając znaki w drugim nawiasie:

      $$
      \frac{2x + 1 - x + 3}{x - 4}
      $$

      Po redukcji wyrazów podobnych otrzymujemy wynik:

      $$
      \frac{x + 4}{x - 4}
      $$
```

## Podsumowanie

- **Dziedzinę wyrażenia wymiernego wyznaczamy zawsze z postaci początkowej** – przed jakimkolwiek skracaniem czynników czy zamianą dzielenia na mnożenie.
- **Skracamy wyłącznie wspólne czynniki iloczynu**, nigdy pojedyncze składniki sumy lub różnicy; przed skracaniem należy rozłożyć licznik i mianownik na czynniki.
- **Przy dzieleniu ułamków** $\frac{A(x)}{B(x)} : \frac{C(x)}{D(x)}$ sprawdzamy trzy warunki dziedziny: $B(x) \neq 0$, $D(x) \neq 0$ oraz $C(x) \neq 0$ (zerowy licznik dzielnika prowadziłby do dzielenia przez zero).
- **Najmniejszy wspólny mianownik** budujemy po rozłożeniu mianowników na czynniki, biorąc każdy występujący czynnik w jego najwyższej potędze, a przy mianownikach przeciwnych stosujemy równość $\frac{A}{b - a} = -\frac{A}{a - b}$.
- **Znak minus przed ułamkiem** dotyczy całego licznika – zawsze wpisuj odejmowany licznik w nawias, a wynikowy licznik sprawdź pod kątem dalszego rozkładu i skrócenia.
