---
title: 'Działania na wyrażeniach wymiernych: dziedzina, skracanie i wspólny mianownik'
requirements: ["II.2"]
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

Na poziomie podstawowym spotyka się głównie proste równania wymierne z mianownikami pierwszego stopnia. Na poziomie rozszerzonym operujemy na dowolnych **wyrażeniach wymiernych** – mnożymy, dzielimy, dodajemy, odejmujemy i upraszczamy ułamki zawierające wielomiany drugiego, trzeciego i wyższych stopni. Kluczem do bezbłędnych rachunków jest jedna żelazna zasada: **najpierw rozkład na czynniki i dziedzina, dopiero potem działania i skracanie**.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia z poziomu podstawowego
prompt: Sprawdź na kartach najważniejsze zasady dotyczące dziedziny oraz rozkładu wielomianów, na których oprzemy dzisiejsze działania.
tabs:
  - label: Dziedzina i zakaz zera
    text: 'Dzielenie przez zero nie ma sensu liczbowego, ponieważ dla $a \neq 0$ równanie $0 \cdot k = a$ jest sprzeczne, a dla $a = 0$ ma nieskończenie wiele rozwiązań. Z dziedziny wyrzucamy każdą liczbę zerującą którykolwiek mianownik.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do dziedziny równań wymiernych
  - label: Wyłączanie przed nawias
    text: 'Zanim spróbujesz trudniejszej metody, sprawdź, czy wszystkie wyrazy licznika lub mianownika mają wspólny czynnik, na przykład $x^2 - 2x = x(x - 2)$ albo $3x + 6 = 3(x + 2)$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: Wzory skróconego mnożenia
    text: 'Różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$ oraz kwadraty sumy i różnicy $(a \pm b)^2 = a^2 \pm 2ab + b^2$ pojawiają się w mianownikach niemal każdego zadania z wyrażeń wymiernych.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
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

  w którym wielomian $Q(x)$ stojący w mianowniku nie jest wielomianem zerowym.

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

Widzisz warunek konieczny: wyrażenie $C$ musi być **wspólnym czynnikiem** (czyli mnożyć cały licznik i cały mianownik), a nie składnikiem sumy lub różnicy! Jeśli w liczniku lub mianowniku widzisz dodawanie albo odejmowanie, musisz najpierw rozłożyć oba wielomiany na iloczyn czynników.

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
title: Przykład 1 – Wyznaczenie dziedziny i skrócenie ułamka algebraicznego
intro: 'Wyznaczymy dziedzinę i uprościmy wyrażenie $\frac{x^3 - 8}{x^2 - 4}$.'
steps:
  - label: Krok 1 – Warunek dziedziny z wyjściowego mianownika
    eq: 'x^2 - 4 \neq 0'
    op: 'Rozkładamy mianownik ze wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$'
    why: 'Postać iloczynowa pozwala natychmiast odczytać wszystkie liczby rzeczywiste, które zerują mianownik.'
  - label: Krok 2 – Wyznaczenie zakazanych wartości zmiennej
    eq: '(x - 2)(x + 2) \neq 0'
    op: 'Zapisujemy zbiór dziedziny $D$, wykluczając liczby $2$ oraz $-2$'
    why: 'Iloczyn dwóch liczb jest różny od zera wtedy i tylko wtedy, gdy każdy z czynników jest różny od zera: $x - 2 \neq 0$ oraz $x + 2 \neq 0$.'
  - label: Krok 3 – Dziedzina wyrażenia
    eq: 'D = \mathbb{R} \setminus \{-2, 2\}'
    op: 'Rozkładamy licznik $x^3 - 8$ ze wzoru na różnicę sześcianów i przepisujemy ułamek w postaci iloczynowej'
    why: 'Aby skrócić ułamek, musimy mieć iloczyn zarówno w liczniku, jak i w mianowniku. Wyrażenie $x^3 - 8$ ma postać $x^3 - 2^3$.'
  - label: Krok 4 – Postać iloczynowa licznika i mianownika
    eq: '\frac{x^3 - 8}{x^2 - 4} = \frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)}'
    op: 'Skracamy wspólny czynnik $(x - 2)$ w liczniku i mianowniku'
    why: 'W dziedzinie $D$ zachodzi warunek $x \neq 2$, więc czynnik $(x - 2)$ jest zawsze różny od zera i możemy podzielić przez czynnik $(x - 2)$ zarówno licznik, jak i mianownik.'
  - label: Krok 5 – Uproszczony ułamek
    eq: '\frac{x^2 + 2x + 4}{x + 2} \qquad \text{dla } x \in \mathbb{R} \setminus \{-2, 2\}'
    note: 'Szybki test dla $x = 3$: wyjściowe wyrażenie daje $\frac{27 - 8}{9 - 4} = \frac{19}{5}$, a postać uproszczona daje $\frac{9 + 6 + 4}{3 + 2} = \frac{19}{5}$.'
result: 'Dla każdego $x \in \mathbb{R} \setminus \{-2, 2\}$ wyrażenie upraszcza się do $\frac{x^2 + 2x + 4}{x + 2}$.'
```

## Mnożenie i dzielenie wyrażeń wymiernych – pułapka licznika dzielnika

Mnożenie wyrażeń wymiernych przebiega dokładnie tak samo jak mnożenie zwykłych ułamków: mnożymy licznik przez licznik oraz mianownik przez mianownik.

$$
\frac{A(x)}{B(x)} \cdot \frac{C(x)}{D(x)} = \frac{A(x) \cdot C(x)}{B(x) \cdot D(x)} \qquad \text{dla } B(x) \neq 0 \text{ oraz } D(x) \neq 0
$$

Złota zasada praktyczna: **nigdy nie wymnażaj liczników ani mianowników na początku!** Jeśli najpierw rozłożysz wszystkie cztery wielomiany na czynniki, skrócisz wspólne nawiasy w kilka sekund i unikniesz rachunków na wielomianach czwartego lub piątego stopnia.

Przy **dzieleniu** wyrażeń wymiernych mnożymy pierwszy ułamek przez odwrotność drugiego ułamka:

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

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Skąd biorą się dziurki w dzieleniu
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

Zobaczmy całą procedurę na przykładzie ilorazu dwóch ułamków z wielomianami kwadratowymi.

```derivation
title: Przykład 2 – Dzielenie wyrażeń wymiernych z pełną kontrolą dziedziny
intro: 'Wyznaczymy dziedzinę i uprościmy iloraz $\frac{x^2 - 9}{x^2 + 2x} : \frac{x^2 - 6x + 9}{x^2 - 4}$.'
steps:
  - label: Krok 1 – Rozkład wszystkich czterech wielomianów na czynniki
    text: 'Zanim wyznaczymy dziedzinę i odwrócimy drugi ułamek, zamieniamy każdy wielomian na iloczyn.'
    eq: '\frac{(x - 3)(x + 3)}{x(x + 2)} : \frac{(x - 3)^2}{(x - 2)(x + 2)}'
    op: 'Zapisujemy wszystkie trzy warunki dziedziny dzielenia: oba mianowniki i licznik dzielnika różne od zera'
    why: 'Mianownik pierwszego ułamka $x(x + 2)$ i mianownik drugiego ułamka $(x - 2)(x + 2)$ nie mogą być zerem, a licznik dzielnika $(x - 3)^2$ nie może być zerem, ponieważ nie wolno dzielić przez zero.'
  - label: Krok 2 – Wyznaczenie dziedziny ilorazu
    eq: 'x(x + 2) \neq 0, \quad (x - 2)(x + 2) \neq 0, \quad (x - 3)^2 \neq 0'
    op: 'Odczytujemy wykluczone liczby i zapisujemy zbiór dziedziny $D$'
    why: 'Z pierwszego warunku odrzucamy $0$ i $-2$, z drugiego $2$ i $-2$, a z trzeciego liczbę $3$. Wszystkie cztery liczby tworzą zbiór wykluczeń.'
  - label: Krok 3 – Zapis dziedziny i zamiana dzielenia na mnożenie
    text: 'Dziedziną wyrażenia jest zbiór $D = \mathbb{R} \setminus \{-2, 0, 2, 3\}$. W tej dziedzinie zamieniamy dzielenie na mnożenie przez odwrotność drugiego ułamka.'
    eq: '\frac{(x - 3)(x + 3)}{x(x + 2)} \cdot \frac{(x - 2)(x + 2)}{(x - 3)^2}'
    op: 'Skracamy wspólne czynniki $(x + 2)$ oraz jeden czynnik $(x - 3)$ między licznikami a mianownikami'
    why: 'W dziedzinie $D$ mamy $x \neq -2$ oraz $x \neq 3$, więc oba skracane czynniki są niezerowe. Z potęgi $(x - 3)^2$ w mianowniku pozostaje pojedynczy czynnik $(x - 3)$.'
  - label: Krok 4 – Zapis wyniku na jednej kresce ułamkowej
    eq: '\frac{(x + 3)(x - 2)}{x(x - 3)} \qquad \text{dla } x \in \mathbb{R} \setminus \{-2, 0, 2, 3\}'
    note: 'Test dla $x = 5$: wyjściowo mamy $\frac{16}{35} : \frac{4}{21}$, co daje $\frac{16}{35} \cdot \frac{21}{4} = \frac{12}{5}$. Uproszczony wzór daje $\frac{8 \cdot 3}{5 \cdot 2} = \frac{12}{5}$.'
result: 'Dla $x \in \mathbb{R} \setminus \{-2, 0, 2, 3\}$ iloraz jest równy $\frac{(x + 3)(x - 2)}{x(x - 3)}$.'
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
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do nawiasów i kolejności działań
  - label: Postać iloczynowa trójmianu
    text: 'Gdy po redukcji w liczniku lub mianowniku otrzymasz trójmian $ax^2 + bx + c$ o nieujemnym wyróżniku $\Delta$, zapisz ten trójmian jako $a(x - x_1)(x - x_2)$. Taki rozkład często odsłania czynnik do skrócenia!'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Wróć do postaci iloczynowej trójmianu
  - label: Jak to się łączy z odejmowaniem ułamków?
    text: 'W odejmowaniu wyrażeń wymiernych najczęściej traci się punkty w dwóch momentach: przy opuszczaniu nawiasu po znaku minus w liczniku oraz wtedy, gdy zapomni się rozłożyć otrzymany licznik na czynniki i sprawdzić, czy wynik da się jeszcze skrócić.'
```

Warto znać jeszcze jeden drobny, ale niezwykle przydatny trik na mianowniki różniące się jedynie kolejnością odejmowania, takie jak $(x - 3)$ oraz $(3 - x)$. Ponieważ $3 - x = -(x - 3)$, zachodzi równość:

$$
\frac{A}{3 - x} = -\frac{A}{x - 3} \qquad \text{dla } x \neq 3
$$

Wyłączenie znaku minus przed ułamek natychmiast ujednolica oba mianowniki bez konieczności tworzenia sztucznego iloczynu $(x - 3)(3 - x)$.

Prześledź pełny przykład odejmowania ułamków o różnych mianownikach, w którym na końcu następuje niespodziewane skrócenie.

```derivation
title: Przykład 3 – Odejmowanie ułamków z rozkładem mianowników i końcowym skróceniem
intro: 'Wyznaczymy dziedzinę i wykonamy odejmowanie $\frac{x + 3}{x^2 - 1} - \frac{2}{x^2 - x}$.'
steps:
  - label: Krok 1 – Rozkład obu mianowników na czynniki
    eq: '\frac{x + 3}{(x - 1)(x + 1)} - \frac{2}{x(x - 1)}'
    op: 'Wyznaczamy dziedzinę wyrażenia z obu rozłożonych mianowników i rozszerzamy ułamki do wspólnego mianownika $x(x - 1)(x + 1)$'
    why: 'Mianowniki zerują się dla $x = 1$, $x = -1$ oraz $x = 0$. Zapisujemy zbiór $D$ przed rozszerzaniem ułamków.'
  - label: Krok 2 – Wyznaczenie dziedziny i budowa wspólnego mianownika
    text: 'Dziedziną jest zbiór $D = \mathbb{R} \setminus \{-1, 0, 1\}$. Najmniejszy wspólny mianownik zawiera czynniki $x$, $(x - 1)$ oraz $(x + 1)$ – każdy w pierwszej potędze.'
    eq: '\frac{x(x + 3)}{x(x - 1)(x + 1)} - \frac{2(x + 1)}{x(x - 1)(x + 1)}'
    op: 'Zapisujemy różnicę na jednej kresce ułamkowej, biorąc drugi licznik w nawias'
    why: 'Znak minus stojący między ułamkami dotyczy całego iloczynu $2(x + 1)$, więc nawias chroni przed błędnym zapisaniem $-2x + 2$ zamiast $-2x - 2$.'
  - label: Krok 3 – Połączenie liczników na jednej kresce
    eq: '\frac{x(x + 3) - 2(x + 1)}{x(x - 1)(x + 1)}'
    op: 'Wymnażamy nawiasy w liczniku i redukujemy wyrazy podobne'
    why: 'Mianownik pozostawiamy w postaci iloczynowej (nie wymnażamy mianownika!), natomiast licznik musimy uprościć, aby sprawdzić, czy da się rozłożyć na czynniki.'
  - label: Krok 4 – Uproszczenie licznika
    eq: '\frac{x^2 + 3x - 2x - 2}{x(x - 1)(x + 1)}'
    op: 'Redukujemy wyrazy $3x - 2x$ w liczniku'
    why: 'Otrzymujemy uporządkowany trójmian kwadratowy $x^2 + x - 2$.'
  - label: Krok 5 – Trójmian w liczniku
    eq: '\frac{x^2 + x - 2}{x(x - 1)(x + 1)}'
    op: 'Rozkładamy trójmian $x^2 + x - 2$ na postać iloczynową $(x - 1)(x + 2)$'
    why: 'Dla trójmianu $x^2 + x - 2$ wyróżnik wynosi $\Delta = 1 + 8$, czyli $\Delta = 9$, więc pierwiastkami są liczby $x_1 = -2$ oraz $x_2 = 1$. Ten rozkład odsłania wspólny czynnik $(x - 1)$ obecny w mianowniku.'
  - label: Krok 6 – Skrócenie wspólnego czynnika $(x - 1)$
    eq: '\frac{(x - 1)(x + 2)}{x(x - 1)(x + 1)}'
    op: 'Dzielimy licznik i mianownik przez niezerowy czynnik $(x - 1)$'
    why: 'Ponieważ $1 \notin D$, wyrażenie $(x - 1)$ nigdy nie przyjmuje wartości zero w dziedzinie $D$.'
  - label: Krok 7 – Najprostsza postać wyniku
    eq: '\frac{x + 2}{x(x + 1)} \qquad \text{dla } x \in \mathbb{R} \setminus \{-1, 0, 1\}'
    note: 'Test dla $x = 2$: wyjściowo mamy $\frac{5}{3} - \frac{2}{2}$, czyli $\frac{5}{3} - 1 = \frac{2}{3}$. Uproszczony wynik daje $\frac{4}{6} = \frac{2}{3}$.'
result: 'Dla $x \in \mathbb{R} \setminus \{-1, 0, 1\}$ różnica upraszcza się do $\frac{x + 2}{x(x + 1)}$.'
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
steps:
  - label: Krok 1 – Rozkład liczników i mianowników na czynniki
    eq: '\frac{x(x - 2)}{(x - 1)(x + 1)} : \frac{(x - 2)^2}{x + 1}'
    op: 'Zapisujemy wszystkie warunki dziedziny dzielenia'
    why: 'Wykluczamy zera mianownika $(x - 1)(x + 1)$, mianownika $(x + 1)$ oraz licznika dzielnika $(x - 2)^2$.'
  - label: Krok 2 – Wyznaczenie dziedziny
    eq: 'D = \mathbb{R} \setminus \{-1, 1, 2\}'
    op: 'Zamieniamy dzielenie na mnożenie przez odwrotność drugiego ułamka'
    why: 'W dziedzinie $D$ drugi ułamek jest dobrze określony i niezerowy, więc istnieje jego odwrotność.'
  - label: Krok 3 – Zamiana na mnożenie
    eq: '\frac{x(x - 2)}{(x - 1)(x + 1)} \cdot \frac{x + 1}{(x - 2)^2}'
    op: 'Skracamy wspólne czynniki $(x + 1)$ oraz $(x - 2)$'
    why: 'W dziedzinie $D$ zachodzi $x \neq -1$ oraz $x \neq 2$, więc oba skracane wyrażenia są różne od zera.'
  - label: Krok 4 – Postać uproszczona
    eq: '\frac{x}{(x - 1)(x - 2)}'
result: 'Dziedziną wyrażenia jest $D = \mathbb{R} \setminus \{-1, 1, 2\}$, a najprostsza postać wynosi $\frac{x}{(x - 1)(x - 2)}$.'
```

```reveal
title: Zadanie 2 – Przeciwne znaki w mianownikach i wspólny mianownik
prompt: 'Wyznacz dziedzinę i wykonaj działania: $\frac{3}{x - 2} + \frac{1}{2 - x} - \frac{4}{x^2 - 4}$.'
hint: 'Zauważ, że mianownik $2 - x$ to liczba przeciwna do $x - 2$. Po zamianie znaku pierwsze dwa ułamki połączysz od razu bez rozszerzania.'
steps:
  - label: Krok 1 – Rozkład mianowników i wyznaczenie dziedziny
    text: 'Mianowniki to $x - 2$, $-(x - 2)$ oraz $(x - 2)(x + 2)$, więc z dziedziny wykluczamy liczby $2$ oraz $-2$.'
    eq: 'D = \mathbb{R} \setminus \{-2, 2\}'
    op: 'Zastępujemy składnik $\frac{1}{2 - x}$ przez $-\frac{1}{x - 2}$ oraz zapisujemy $x^2 - 4$ jako $(x - 2)(x + 2)$'
    why: 'Wyłączenie znaku minus z mianownika $2 - x$ daje identyczny mianownik $(x - 2)$ jak w pierwszym ułamku.'
  - label: Krok 2 – Ujednolicenie znaków w mianownikach
    eq: '\frac{3}{x - 2} - \frac{1}{x - 2} - \frac{4}{(x - 2)(x + 2)}'
    op: 'Odejmujemy pierwsze dwa ułamki o tym samym mianowniku $(x - 2)$'
    why: 'Połączenie dwóch ułamków z jednakowym mianownikiem natychmiast upraszcza całe wyrażenie przed szukaniem wspólnego mianownika.'
  - label: Krok 3 – Połączenie pierwszych dwóch ułamków
    eq: '\frac{2}{x - 2} - \frac{4}{(x - 2)(x + 2)}'
    op: 'Rozszerzamy pierwszy ułamek przez czynnik $(x + 2)$ do wspólnego mianownika $(x - 2)(x + 2)$'
    why: 'Wspólny mianownik $(x - 2)(x + 2)$ zawiera już czynnik $(x - 2)$, więc drugi ułamek pozostaje bez zmian.'
  - label: Krok 4 – Sprowadzenie do wspólnego mianownika
    eq: '\frac{2(x + 2) - 4}{(x - 2)(x + 2)}'
    op: 'Wymnażamy $2(x + 2)$ i redukujemy wyrazy stałe $4 - 4$ w liczniku'
    why: 'Upraszczamy licznik, aby otrzymać ostateczną postać ułamka.'
  - label: Krok 5 – Postać końcowa
    eq: '\frac{2x}{(x - 2)(x + 2)}'
result: 'Dla $x \in \mathbb{R} \setminus \{-2, 2\}$ wyrażenie jest równe $\frac{2x}{(x - 2)(x + 2)}$ (równoważnie $\frac{2x}{x^2 - 4}$).'
```

```reveal
title: Zadanie 3 – Wyrażenie złożone łączące odejmowanie, mnożenie i różnicę sześcianów
prompt: 'Wyznacz dziedzinę i uprość wyrażenie $\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right) \cdot \frac{x^3 - 1}{2x}$.'
hint: 'Wykonaj najpierw odejmowanie w nawiasie, a w drugim ułamku rozłóż licznik $x^3 - 1$ ze wzoru na różnicę sześcianów.'
steps:
  - label: Krok 1 – Wyznaczenie dziedziny ze wszystkich mianowników
    text: 'Występują trzy mianowniki: $x - 1$, $x + 1$ oraz $2x$. Żaden z nich nie może być zerem.'
    eq: 'D = \mathbb{R} \setminus \{-1, 0, 1\}'
    op: 'Sprowadzamy ułamki wewnątrz nawiasu do wspólnego mianownika $(x - 1)(x + 1)$ i zapisujemy różnicę na jednej kresce ułamkowej'
    why: 'Zgodnie z kolejnością działań najpierw wykonujemy odejmowanie w nawiasie.'
  - label: Krok 2 – Odejmowanie ułamków w nawiasie
    eq: '\frac{(x + 1) - (x - 1)}{(x - 1)(x + 1)} \cdot \frac{x^3 - 1}{2x}'
    op: 'Opuszczamy nawiasy w pierwszym liczniku, pamiętając o zmianie znaku w $-(x - 1)$, oraz rozkładamy $x^3 - 1$'
    why: 'W pierwszym liczniku uzyskamy prostą liczbę stałą, a rozkład $x^3 - 1 = (x - 1)(x^2 + x + 1)$ odsłoni wspólny czynnik $(x - 1)$.'
  - label: Krok 3 – Uproszczenie liczników
    eq: '\frac{2}{(x - 1)(x + 1)} \cdot \frac{(x - 1)(x^2 + x + 1)}{2x}'
    op: 'Skracamy wspólne czynniki $2$ oraz $(x - 1)$'
    why: 'Ponieważ $2 \neq 0$, a w dziedzinie $D$ zachodzi $x \neq 1$, skrócenie czynników $2$ oraz $(x - 1)$ jest całkowicie uprawnione.'
  - label: Krok 4 – Wynik po skróceniu
    eq: '\frac{x^2 + x + 1}{x(x + 1)}'
result: 'Dla $x \in \mathbb{R} \setminus \{-1, 0, 1\}$ wyrażenie upraszcza się do $\frac{x^2 + x + 1}{x(x + 1)}$.'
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
