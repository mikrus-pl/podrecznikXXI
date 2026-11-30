---
title: 'Projekt badawczy: stawianie hipotez matematycznych, dowodzenie i szukanie kontrprzykładów'
requirements: ["S1.4", "VI.1", "VI.3"]
minutes: 45
status: szkic
goals:
  - zaplanujesz i przeprowadzisz mały eksperyment matematyczny z użyciem arkusza kalkulacyjnego, GeoGebry lub Pythona, aby dostrzec prawidłowość i sformułować hipotezę,
  - odróżnisz weryfikację numeryczną (listę sprawdzonych przykładów) od pełnego dowodu matematycznego oraz wyjaśnisz, dlaczego jeden kontrprzykład obala zdanie ogólne,
  - przeprowadzisz wieloetapowy dowód prawdziwej hipotezy lub obalisz fałszywą hipotezę i naprawisz jej założenia,
  - przygotujesz zwięzły raport badawczy dokumentujący badaną prawidłowość, przeprowadzony eksperyment oraz końcowy wniosek.
keywords:
  - hipoteza matematyczna
  - eksperyment matematyczny
  - kontrprzykład
  - dowód matematyczny
  - GeoGebra
  - arkusz kalkulacyjny
  - weryfikacja hipotez
  - metoda badawcza
---

## Pięć idealnych potęg dwójki – i niespodziewane 31

Wyobraź sobie prostą zabawę geometryczną, którą bez trudu sprawdzisz w zeszycie albo w programie GeoGebra. Narysuj okrąg, zaznacz na okręgu $n$ punktów i połącz każdą parę punktów prostą cięciwą (tak, aby żadne trzy cięciwy nie przecinały się w jednym punkcie wewnątrz koła). Następnie policz, na ile maksymalnie rozłącznych obszarów te cięciwy podzieliły całe koło:

- dla $n = 1$ punktu na okręgu (brak cięciw): dostajemy $1$ obszar ($2^0$);
- dla $n = 2$ punktów ($1$ cięciwa): dostajemy $2$ obszary ($2^1$);
- dla $n = 3$ punktów ($3$ cięciwy tworzące trójkąt): dostajemy $4$ obszary ($2^2$);
- dla $n = 4$ punktów ($6$ cięciw): dostajemy $8$ obszarów ($2^3$);
- dla $n = 5$ punktów ($10$ cięciw): dostajemy $16$ obszarów ($2^4$).

Ciąg liczb $1, 2, 4, 8, 16$ wygląda jak podręcznikowy ciąg geometryczny kolejnych potęg liczby $2$. Prawie każdy badacz w tym momencie zapisuje śmiałą **hipotezę**: *„Dla dowolnej liczby całkowitej dodatniej $n$ maksymalna liczba obszarów, na jakie cięciwy łączące $n$ punktów na okręgu dzielą koło, wynosi dokładnie $2^{n - 1}$”*.

Teraz zaznacz $n = 6$ punktów na okręgu (tak, aby żadne trzy cięciwy nie przecinały się w jednym punkcie) i starannie policz wszystkie powstałe obszary (albo sprawdź konstrukcję w GeoGebrze). Oczekujesz liczby $2^5 = 32$, lecz niezależnie od położenia sześciu punktów na okręgu otrzymasz co najwyżej **$31$ obszarów** (przy braku potrójnych przecięć dokładnie $31$) – trzydziesty drugi obszar nigdy nie powstaje! Prawdziwy wzór na maksymalną liczbę obszarów ma postać $\binom{n}{4} + \binom{n}{2} + 1$: dla pierwszych pięciu wartości pokrywa się on z $2^{n - 1}$, a przy $n = 6$ daje $15 + 15 + 1 = 31$.

Ta historia pokazuje sedno prawdziwej pracy matematycznej: **eksperyment i narzędzia cyfrowe są genialne do odkrywania hipotez**, lecz nawet pięć (albo pięć milionów!) zgodnych przykładów nie daje gwarancji prawdy. Z kolei **jeden jedyny przypadek łamiący tezę** (tutaj $n = 6$) bezpowrotnie obala fałszywą hipotezę. W tej lekcji wcielisz się w rolę badacza: od obserwacji i testów cyfrowych przejdziesz aż do szczelnego dowodu albo trafnego kontrprzykładu.

```recap
title: 'Zanim zaczniesz badanie – przypomnij sobie fundamenty rozumowania'
prompt: 'Skuteczny projekt badawczy łączy sprawność w przekształceniach algebraicznych ze ścisłym językiem logicznym. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć podstawy.'
tabs:
  - label: 'Dowód a kontrprzykład'
    text: 'Zdanie ogólne („dla każdego $x$ z pewnego zbioru zachodzi...”) wymaga **dowodu** opartego na ogólnych symbolach, który obejmuje wszystkie przypadki naraz. Do **obalenia** takiego zdania wystarczy jeden konkretny obiekt spełniający założenia i łamiący tezę – czyli **kontrprzykład**.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: 'Wróć do lekcji o uzasadnianiu i dowodach'
  - label: 'Wzory skróconego mnożenia'
    text: 'Wiele hipotez algebraicznych i arytmetycznych udowadnia się przez rozkład na czynniki lub zwinięcie wyrażenia w kwadrat albo sześcian: $(a \pm b)^2 = a^2 \pm 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: 'Przypomnij wzory skróconego mnożenia'
  - label: 'Jak to się łączy z dzisiejszym projektem?'
    text: 'W zwykłym zadaniu ktoś z góry mówi Ci, czy zdanie jest prawdziwe („wykaż, że...”). W projekcie badawczym najpierw nie znasz odpowiedzi: samodzielnie zbierasz dane, stawiasz hipotezę, próbujesz ją złamać na przypadkach skrajnych, a dopiero potem budujesz dowód albo poprawiasz jej założenia.'
```

## Cztery etapy pracy badawczej i rola narzędzi cyfrowych

```callout
kind: definicja
title: 'Hipoteza matematyczna'
text: |
  **Hipoteza matematyczna** to precyzyjnie sformułowane przypuszczenie o pewnej ogólnej własności obiektów matematycznych (liczb, wielomianów, funkcji lub figur), które powstało na podstawie obserwacji, eksperymentów albo analogii, ale **nie zostało jeszcze ani udowodnione, ani obalone**.

  Każda dobrze postawiona hipoteza składa się z dwóch wyraźnych części: **założenia** (jakie dokładnie obiekty badamy, np. $n \in \mathbb{Z}$, $a > 0$, trójkąt ostrokątny) oraz **tezy** (jaka własność ma zawsze zachodzić).
```

Praca badawcza (indywidualna lub zespołowa) przebiega zawsze według uporządkowanego cyklu, który chroni przed chaotycznym zgadywaniem.

```steps
title: 'Cykl projektu badawczego w czterech etapach'
steps:
  - icon: '1'
    title: 'Eksploracja i zbieranie danych'
    text: 'Sprawdź kilkanaście przypadków ręcznie albo z użyciem narzędzia cyfrowego. W algebrze i arytmetyce sięgnij po **arkusz kalkulacyjny** lub krótki skrypt w **Pythonie** (szybko wyliczą setki wartości). W geometrii otwórz **GeoGebrę**, zbuduj konstrukcję z zachowaniem założeń i przeciągaj wierzchołki, obserwując, które wielkości pozostają stałe (**niezmienniki**).'
  - icon: '2'
    title: 'Sformułowanie hipotezy'
    text: 'Zapisz dostrzeżoną prawidłowość w formie pełnego zdania matematycznego z precyzyjnymi założeniami. Unikaj niejasnych określeń typu „dla dużych liczb” lub „dla zwykłych trójkątów” – dokładnie wskaż zbiór badanych obiektów.'
  - icon: '3'
    title: 'Test wytrzymałości: polowanie na kontrprzykład albo budowa dowodu'
    text: 'Zanim spróbujesz dowodzić hipotezy, spróbuj ją **zepsuć**! Przetestuj przypadki graniczne: liczbę $0$, liczby ujemne, ułamki z przedziału $(0, 1)$, równe argumenty ($a = b$), trójkąty rozwartokątne i równoboczne. Jeśli znajdziesz przypadek spełniający założenia i łamiący tezę – masz kontrprzykład (i możesz spróbować naprawić hipotezę). Jeśli hipoteza opiera się wszystkim testom – przystąp do ogólnego dowodu.'
  - icon: '4'
    title: 'Raport i prezentacja wyników'
    text: 'Gdy cały materiał badawczy jest już gotowy, uporządkuj wyniki w formie ustalonej z nauczycielem (krótka prezentacja, plakat, karta badawcza lub plik z arkusza i GeoGebry): przedstaw problem, tabelę lub rysunek z eksperymentu, treść hipotezy, pełny dowód albo kontrprzykład oraz wnioski.'
done: 'Znasz już cały warsztat badacza – pora sprawdzić go na dwóch pełnych studiach przypadków!'
```

```scene
model: matematyka/tales-ramiona-kata
title: 'Eksperyment jak w GeoGebrze: środki boków czworokąta'
caption: 'Przeciągaj wierzchołki $A$, $B$, $C$, $D$. Zielony czworokąt łączy środki boków; długości są mierzone z rysunku i zaokrąglone do części dziesiątych – jak w programie do geometrii.'
height: 440
markers: false
params: { tryb: srodki, figura: czworokat, przekatna: false }
controls:
  - id: figura
    label: Figura
    type: choice
    value: czworokat
    options: [{ value: czworokat, label: czworokąt }, { value: trojkat, label: 'trójkąt (przypomnienie)' }]
steps:
  - title: 'Etap 1: zbieraj dane'
    text: 'Połącz środki kolejnych boków. Odczytaj pary długości w panelu: przeciwległe boki zielonego czworokąta wychodzą równe, a znak $\parallel$ mówi, że są równoległe.'
    focus: odcinek-srodkow
    state: { figura: czworokat }
  - title: 'Etap 3: spróbuj zepsuć'
    text: 'Przeciągnij wierzchołki w skrajne położenia: bardzo wąski czworokąt, prawie trójkąt, „latawiec”. Jeśli zielona figura choć raz przestanie być równoległobokiem – masz kontrprzykład.'
    state: { figura: czworokat }
  - title: Pomiar to jeszcze nie dowód
    text: 'Ekran pokazuje długości z dokładnością do $0{,}1$ i sprawdza tylko ten jeden kształt, który widzisz. Hipotezę „$KLMN$ jest zawsze równoległobokiem” dowodzi się dopiero w zadaniu 3 – twierdzeniem o odcinku łączącym środki boków trójkąta (przełącz na trójkąt, żeby je sobie przypomnieć).'
    focus: proporcje
    state: { figura: czworokat }
parts:
  - id: figura
    name: Czworokąt ABCD
    text: 'Dowolny czworokąt – wierzchołki można przeciągać.'
  - id: srodki
    name: Środki boków
    text: '$K$, $L$, $M$, $N$ – środki boków $AB$, $BC$, $CD$, $DA$.'
  - id: odcinek-srodkow
    name: Czworokąt KLMN
    text: 'Odcinki łączące środki kolejnych boków. Takie same kreski – równe długości.'
  - id: proporcje
    name: Pomiary
    text: 'Długości przeciwległych boków $KLMN$ i informacja o równoległości.'
```

```callout
kind: uwaga
title: 'Co narzędzie cyfrowe potrafi, a czego NIE potrafi?'
text: |
  Arkusz kalkulacyjny, Python i GeoGebra potrafią w ułamku sekundy przetestować tysiące przypadków, wykryć ukrytą prawidłowość i błyskawicznie znaleźć kontrprzykład dla błędnego przypuszczenia.

  Narzędzia cyfrowe **nie zastępują jednak dowodu matematycznego** z dwóch powodów:
  1. Komputer sprawdza zawsze **skończoną** liczbę przypadków, a hipoteza ogólna dotyczy zbioru nieskończonego.
  2. Obliczenia komputerowe działają na przybliżeniach dziesiętnych (np. GeoGebra może wyświetlić $90{,}00^\circ$ dla kąta $89{,}998^\circ$). Dowód symboliczny daje pewność absolutną.
```

## Studium przypadku 1: Od tabeli w arkuszu do pełnego dowodu

Wyobraź sobie, że badasz w arkuszu kalkulacyjnym sumę sześcianów trzech kolejnych liczb całkowitych. Wpisujesz w pierwszej kolumnie środkową liczbę całkowitą $n$, a w drugiej kolumnie formułę `(n - 1)^3 + n^3 + (n + 1)^3`. Oto początkowe wiersze Twojej tabeli:

| Środkowa liczba $n$ | Trzy kolejne liczby | Suma sześcianów $S(n)$ | Rozkład na iloczyn z liczbą $9$ |
|---:|---|---:|---|
| $0$ | $-1,\ 0,\ 1$ | $0$ | $9 \cdot 0$ |
| $1$ | $0,\ 1,\ 2$ | $9$ | $9 \cdot 1$ |
| $2$ | $1,\ 2,\ 3$ | $36$ | $9 \cdot 4$ |
| $3$ | $2,\ 3,\ 4$ | $99$ | $9 \cdot 11$ |
| $4$ | $3,\ 4,\ 5$ | $216$ | $9 \cdot 24$ |

Wszystkie wyniki w tabeli dzielą się przez $9$! Nawet gdy przeciągniesz formułę w arkuszu do $n = 500$ i sprawdzisz funkcję `MOD(S(n); 9)`, w każdym wierszu otrzymujesz resztę $0$. Na tej podstawie stawiamy precyzyjną **hipotezę**:

> *Dla każdej liczby całkowitej $n$ suma sześcianów trzech kolejnych liczb całkowitych $(n - 1)^3 + n^3 + (n + 1)^3$ jest podzielna przez $9$.*

Dlaczego w zapisie wybraliśmy układ symetryczny $(n - 1), n, (n + 1)$ zamiast $k, k + 1, k + 2$? Ponieważ przy rozwijaniu sześcianów znaki przy parzystych potęgach się zniosą i rachunek będzie o połowę krótszy. Sprawdźmy ten dowód linijka po linijce.

```derivation
title: 'Dowód hipotezy o sumie sześcianów trzech kolejnych liczb całkowitych'
intro: 'Niech $n \in \mathbb{Z}$ będzie dowolną liczbą całkowitą. Oznaczamy przez $S(n)$ sumę sześcianów trzech kolejnych liczb całkowitych $n - 1$, $n$ oraz $n + 1$.'
task: 'S(n) = (n - 1)^3 + n^3 + (n + 1)^3 \ \text{ dzieli się przez } 9'
idea: 'Liczba dzieli się przez $9$, gdy da się ją zapisać jako $9 \cdot (\text{liczba całkowita})$. Rozwijamy sześciany i upraszczamy, a potem przegrupowujemy wynik tak, by pojawił się iloczyn trzech kolejnych liczb całkowitych – on zawsze dzieli się przez $3$ i daje brakującą trójkę.'
steps:
  - label: 'Uproszczenie'
    eq: 'S(n) = (n - 1)^3 + n^3 + (n + 1)^3'
    op: 'Rozwijamy sześcian różnicy i sześcian sumy'
    why: 'Wzory $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$ oraz $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ stosujemy dla $a = n$ i $b = 1$.'
  - eq: 'S(n) = (n^3 - 3n^2 + 3n - 1) + n^3 + (n^3 + 3n^2 + 3n + 1)'
    op: 'Redukujemy wyrazy podobne'
    why: 'Wyrazy $-3n^2$ i $+3n^2$ oraz $-1$ i $+1$ są przeciwne, więc się znoszą – po to wybraliśmy układ symetryczny $n - 1$, $n$, $n + 1$. Zostaje $n^3 + n^3 + n^3 = 3n^3$ oraz $3n + 3n = 6n$.'
  - label: 'Szukanie dzielnika 9'
    eq: 'S(n) = 3n^3 + 6n'
    op: 'Rozbijamy składnik $6n$ na $-3n + 9n$'
    why: 'Z zapisu $3n^3 + 6n = 3(n^3 + 2n)$ widać tylko jedną trójkę, a potrzebujemy dziewiątki. Składnik $9n$ już dzieli się przez $9$, a z reszty powstaje $3n^3 - 3n = 3(n^3 - n)$ – a $n^3 - n$ rozkłada się na iloczyn trzech kolejnych liczb.'
  - eq: 'S(n) = 3n^3 - 3n + 9n'
    op: 'Wyłączamy $3n$ przed nawias z dwóch pierwszych składników'
  - eq: 'S(n) = 3n(n^2 - 1) + 9n'
    op: 'Rozkładamy $n^2 - 1$ ze wzoru na różnicę kwadratów'
    why: '$n^2 - 1 = n^2 - 1^2 = (n - 1)(n + 1)$ – obok liczby $n$ pojawiają się jej dwaj sąsiedzi.'
  - eq: 'S(n) = 3(n - 1)n(n + 1) + 9n'
    op: 'Iloczyn trzech kolejnych liczb zapisujemy jako $3k$ dla pewnego $k \in \mathbb{Z}$'
    why: 'Co trzecia liczba całkowita jest wielokrotnością $3$, więc trzy kolejne liczby nie mogą jej ominąć: przy dzieleniu przez $3$ dają trzy różne reszty $0, 1, 2$. Iloczyn, w którym jeden czynnik dzieli się przez $3$, też dzieli się przez $3$.'
  - eq: 'S(n) = 3 \cdot 3k + 9n'
    op: 'Mnożymy $3 \cdot 3 = 9$ i wyłączamy $9$ przed nawias'
final: 'S(n) = 9k + 9n = 9(k + n)'
result: 'Ponieważ liczby $k$ i $n$ są całkowite, ich suma $k + n$ również jest liczbą całkowitą. Oznacza to, że suma sześcianów trzech kolejnych liczb całkowitych jest zawsze podzielna przez $9$ – hipoteza została w pełni udowodniona.'
```

## Studium przypadku 2: Jak kontrprzykład obala hipotezę i pomaga ją naprawić

Nie każda rozsądnie brzmiąca hipoteza okazuje się prawdziwa. Bardzo często pułapką staje się zbytnio uogólniona **analogia**. Zobaczmy to na przykładzie.

Znasz prawdziwy fakt dla liczb dodatnich: jeśli $a > 0$ i $b > 0$, to kwadrat sumy $(a + b)^2$ jest większy od sumy kwadratów $a^2 + b^2$ (na przykład dla $a = 2$ i $b = 3$ mamy $(2 + 3)^2 = 25$ oraz $2^2 + 3^2 = 13$, a $25 > 13$). Badacz sprawdza dodatkowo dwie liczby ujemne $a = -2$ i $b = -3$: dostaje $(-5)^2 = 25 > 13$ – też działa! Sprawdza zera: $(0 + 0)^2 = 0 \ge 0$ – nadal działa! Kusi więc, by ogłosić **hipotezę A**:

> *Dla każdych dwóch liczb rzeczywistych $a$ i $b$ zachodzi nierówność $(a + b)^2 \ge a^2 + b^2$.*

Zanim poświęcisz godzinę na próbę dowodu, zastosuj zasadę badacza: **przetestuj przypadek przeciwnych znaków** ($a > 0$, $b < 0$), na przykład parę $a = 2$ oraz $b = -1$.

```derivation
title: 'Obalenie hipotezy A kontrprzykładem i odnalezienie prawdziwego warunku'
intro: 'Hipoteza A: dla każdych liczb rzeczywistych $a$ i $b$ zachodzi nierówność $(a + b)^2 \ge a^2 + b^2$.'
idea: 'Hipotezę o **każdych** liczbach obala jeden kontrprzykład – wystarczy jedna para, dla której nierówność nie zachodzi. Potem badamy różnicę obu stron dla dowolnych $a$ i $b$: pokaże, dlaczego hipoteza zawiodła i przy jakim założeniu jest prawdziwa.'
parts:
  - label: 'a) kontrprzykład $a = 2$, $b = -1$'
    task: '(2 + (-1))^2 \ge 2^2 + (-1)^2\,?'
    steps:
      - eq: 'L = (2 + (-1))^2 = 1^2 = 1'
        op: 'Podstawiamy te same liczby do prawej strony'
        why: 'Kwadrat liczby ujemnej jest dodatni: $(-1)^2 = (-1) \cdot (-1) = 1$.'
      - eq: 'P = 2^2 + (-1)^2 = 4 + 1 = 5'
        op: 'Porównujemy obie strony'
    final: 'L = 1 < 5 = P'
  - label: 'b) dlaczego hipoteza zawiodła?'
    task: 'L - P = (a + b)^2 - (a^2 + b^2)'
    idea: 'Nierówność $L \ge P$ znaczy to samo co $L - P \ge 0$, więc badamy znak różnicy. Kwadrat sumy rozwijamy wzorem $(a + b)^2 = a^2 + 2ab + b^2$.'
    steps:
      - eq: 'L - P = a^2 + 2ab + b^2 - a^2 - b^2'
        op: 'Redukujemy wyrazy przeciwne'
        why: 'Minus przed nawiasem zmienił znaki $a^2$ i $b^2$, więc $a^2 - a^2 = 0$ i $b^2 - b^2 = 0$. O znaku różnicy decyduje już tylko $2ab$.'
    final: 'L - P = 2ab'
result: 'Para $(a, b) = (2, -1)$ jest kontrprzykładem: dla niej $L < P$, więc hipoteza A jest fałszywa. Różnica $L - P = 2ab$ jest nieujemna dokładnie wtedy, gdy $ab \ge 0$. Poprawiona i udowodniona wersja twierdzenia brzmi: *Dla dowolnych liczb rzeczywistych $a$ i $b$ spełniających warunek $ab \ge 0$ (czyli mających ten sam znak albo z których co najmniej jedna jest zerem) zachodzi nierówność $(a + b)^2 \ge a^2 + b^2$.*'
```

## Bank tematów do własnego projektu badawczego

Poniższa tabela zawiera cztery gotowe kierunki badań (indywidualnych lub zespołowych), które bezpośrednio wykorzystują matematykę klasy drugiej i narzędzia cyfrowe. Wybierz jeden temat, przeprowadź eksperyment, sformułuj własną hipotezę, rozstrzygnij ją i przygotuj prezentację wyników.

| Propozycja tematu projektu | Narzędzie do eksploracji | Pytanie startowe do postawienia hipotezy |
|---|---|---|
| **Reszty kwadratów liczb całkowitych** | Arkusz kalkulacyjny lub Python | Jakie reszty może dawać liczba $n^2$ przy dzieleniu przez $4$, przez $5$ oraz przez $8$? Które reszty nigdy nie występują i jak to udowodnić z dzielenia z resztą? |
| **Środki boków dowolnego czworokąta** | GeoGebra | Połącz odcinkami środki kolejnych boków dowolnego czworokąta wypukłego $ABCD$. Jaką figurę tworzą te cztery odcinki podczas przeciągania wierzchołków i jak jej pole ma się do pola czworokąta $ABCD$? |
| **Logarytm sumy a suma logarytmów** | Arkusz kalkulacyjny lub wykres | Dla jakich liczb dodatnich $x$ zachodzi równość $\log_2(x + 2) = \log_2 x + \log_2 2$? Czy to tożsamość, fałszywa hipoteza, czy równanie o dokładnie jednym rozwiązaniu? |
| **Trójkąt zbudowany ze środkowych** | GeoGebra | Zbuduj trójkąt, którego boki mają długości równe trzem środkowym wyjściowego trójkąta $ABC$. Jaki stały stosunek wiąże pole nowego trójkąta z polem trójkąta $ABC$? |

```recap
title: 'Narzędzia przydatne podczas pracy nad wybranym tematem'
prompt: 'W zależności od tego, czy wybierzesz projekt geometryczny, czy algebraiczny, te dwie lekcje pomogą Ci w budowie uzasadnienia.'
tabs:
  - label: 'Podobieństwo trójkątów w dowodach'
    text: 'W zadaniach geometrycznych o środkach boków i proporcjach (takich jak badanie czworokąta $ABCD$ w GeoGebrze) kluczowy jest odcinek łączący środki dwóch boków trójkąta: jest równoległy do trzeciego boku i równy jego połowie.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: 'Przypomnij trójkąty podobne'
  - label: 'Prawa działań na logarytmach'
    text: 'Pamiętaj, że suma logarytmów o tej samej podstawie daje logarytm **iloczynu** ($\log_a x + \log_a y = \log_a(x \cdot y)$ dla $x, y > 0$), a nie logarytm sumy.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: 'Przypomnij prawa działań na logarytmach'
  - label: 'Jak połączyć to z raportem badawczym?'
    text: 'Dobry raport badawczy nie kończy się na samym wyniku z komputera: po ekranie z GeoGebry lub tabeli z arkusza zawsze pokaż dowód oparty na poznanych własnościach albo dokładnie uzasadniony kontrprzykład.'
```

## Zadania do samodzielnego rozwiązania

Zanim rozpoczniesz dłuższy projekt, poćwicz wszystkie trzy umiejętności badawcze – stawianie hipotezy i dowód arytmetyczny, obalanie zwodniczego wzoru kontrprzykładem oraz dowód hipotezy odkrytej w GeoGebrze.

```reveal
title: 'Zadanie 1: Hipoteza o różnicy kwadratów dwóch liczb nieparzystych'
prompt: 'Oblicz kilka przykładów różnicy kwadratów liczb całkowitych nieparzystych ($3^2 - 1^2 = 8$, $5^2 - 3^2 = 16$, $7^2 - 1^2 = 48$, $9^2 - 5^2 = 56$). Sformułuj hipotezę o **największym** wspólnym dzielniku gwarantowanym dla każdej pary liczb całkowitych nieparzystych $a, b$, a następnie udowodnij tę hipotezę.'
hint: 'Zapisz liczby nieparzyste jako $a = 2k + 1$ oraz $b = 2m + 1$ ($k, m \in \mathbb{Z}$), rozłóż $a^2 - b^2$ na iloczyn $(a - b)(a + b)$ i zbadaj parzystość sumy dwóch czynników nawiasowych.'
idea: 'Hipoteza: wszystkie sprawdzone różnice ($8, 16, 48, 56$) dzielą się przez $8$, a przykład $3^2 - 1^2 = 8$ wyklucza większy gwarantowany dzielnik, więc dla każdych nieparzystych $a, b$ liczba $a^2 - b^2$ dzieli się przez $8$. Dowód: każdą liczbę nieparzystą zapisujemy jako $2k + 1$ (liczba parzysta i jeszcze jeden), różnicę kwadratów zamieniamy na iloczyn i zbieramy w nim trzy czynniki $2$.'
steps:
  - label: 'Zapis ogólny'
    eq: 'a^2 - b^2 = (a - b)(a + b)'
    op: 'Podstawiamy $a = 2k + 1$ oraz $b = 2m + 1$ ($k, m \in \mathbb{Z}$)'
    why: 'Wzór na różnicę kwadratów zamienia odejmowanie na iloczyn, a w iloczynie łatwo zbierać dzielniki – każdy czynnik dokłada swoje.'
  - eq: 'a^2 - b^2 = \bigl((2k + 1) - (2m + 1)\bigr)\bigl((2k + 1) + (2m + 1)\bigr)'
    op: 'Upraszczamy oba nawiasy'
    why: 'W pierwszym nawiasie jedynki się odejmują ($1 - 1 = 0$), w drugim dodają ($1 + 1 = 2$).'
  - label: 'Czynnik 4'
    eq: 'a^2 - b^2 = (2k - 2m)(2k + 2m + 2)'
    op: 'Wyłączamy $2$ z każdego nawiasu i mnożymy $2 \cdot 2 = 4$'
    why: 'W obu nawiasach wszystkie składniki są parzyste: $2k - 2m = 2(k - m)$ i $2k + 2m + 2 = 2(k + m + 1)$ (rozdzielność mnożenia).'
  - label: 'Brakująca dwójka'
    eq: 'a^2 - b^2 = 4(k - m)(k + m + 1)'
    op: 'Dodajemy do siebie czynniki $(k - m)$ i $(k + m + 1)$'
    why: 'Do podzielności przez $8$ brakuje jeszcze jednej dwójki. Wystarczy pokazać, że jedna z liczb $(k - m)$, $(k + m + 1)$ jest parzysta – ich suma to powie.'
  - eq: '(k - m) + (k + m + 1) = 2k + 1'
    op: 'Iloczyn $(k - m)(k + m + 1)$ zapisujemy jako $2t$ ($t \in \mathbb{Z}$)'
    why: 'Dwie parzyste albo dwie nieparzyste liczby dają sumę parzystą. Skoro suma $2k + 1$ jest nieparzysta, jedna z liczb jest parzysta, a druga nieparzysta. Iloczyn z czynnikiem parzystym jest parzysty.'
  - eq: 'a^2 - b^2 = 4 \cdot 2t'
    op: 'Mnożymy $4 \cdot 2 = 8$'
final: 'a^2 - b^2 = 8t, \quad t \in \mathbb{Z}'
result: 'Dla każdych dwóch liczb całkowitych nieparzystych $a$ i $b$ liczba $a^2 - b^2$ dzieli się przez $8$, a ponieważ dla $a = 3$ i $b = 1$ wynosi dokładnie $8$, liczba $8$ jest największym wspólnym gwarantowanym dzielnikiem.'
```

```reveal
title: 'Zadanie 2: Polowanie na kontrprzykład dla wzoru na liczby pierwsze'
prompt: 'Uczeń sprawdził wartości wielomianu $P(n) = n^2 - n + 11$ dla $n = 1, 2, 3, 4, 5$ i otrzymał kolejno liczby $11, 13, 17, 23, 31$ – wszystkie okazały się pierwsze. Postawił hipotezę: *„Dla każdej liczby całkowitej dodatniej $n$ wartość $P(n) = n^2 - n + 11$ jest liczbą pierwszą”*. Rozstrzygnij prawdziwość tej hipotezy, wskazując świadomy sposób znalezienia kontrprzykładu (bez zgadywania na ślepo).'
hint: 'Zastanów się, jaką wartość $n$ trzeba podstawić do wyrażenia $n^2 - n + 11$, aby wszystkie trzy składniki dzieliły się przez $11$!'
idea: 'Hipotezę „dla każdego $n$” obala jeden kontrprzykład. Szukamy go świadomie: dla $n = 11$ każdy z trzech składników $n^2$, $n$ i $11$ dzieli się przez $11$, więc cała suma też – a liczba większa od $11$ i podzielna przez $11$ nie może być pierwsza.'
steps:
  - eq: 'P(11) = 11^2 - 11 + 11'
    op: 'Redukujemy $-11$ oraz $+11$'
    why: 'Liczba dodana do liczby przeciwnej daje zero – zostaje samo $11^2$.'
  - eq: 'P(11) = 11^2 = 121'
    op: 'Zapisujemy $121$ jako iloczyn'
    why: 'Liczba pierwsza ma dokładnie dwa dzielniki: $1$ i samą siebie. Jeśli $121$ ma dzielnik leżący między nimi, jest złożona.'
final: 'P(11) = 121 = 11 \cdot 11'
result: 'Hipoteza jest **fałszywa**. Liczba $n = 11$ spełnia założenie ($n$ jest liczbą całkowitą dodatnią), ale wartość $P(11) = 121 = 11^2$ jest liczbą złożoną, co obala hipotezę jednym kontrprzykładem.'
```

```reveal
title: 'Zadanie 3: Dowód hipotezy odkrytej w GeoGebrze (twierdzenie Varignona)'
prompt: 'W dowolnym czworokącie wypukłym $ABCD$ punkty $K, L, M, N$ są odpowiednio środkami boków $AB, BC, CD, DA$. Eksperyment w GeoGebrze podpowiada hipotezę: *„Czworokąt $KLMN$ jest zawsze równoległobokiem”*. Udowodnij tę hipotezę, prowadząc przekątną $AC$ czworokąta $ABCD$.'
hint: 'Przekątna $AC$ dzieli czworokąt $ABCD$ na dwa trójkąty: $\triangle ABC$ oraz $\triangle ADC$. Zastosuj twierdzenie odwrotne do twierdzenia Talesa oraz podobieństwo trójkątów w każdym z tych dwóch trójkątów.'
idea: 'Przekątna $AC$ dzieli czworokąt na dwa trójkąty. W każdym z nich odcinek łączący środki dwóch boków jest równoległy do trzeciego boku – czyli do $AC$ – i równy jego połowie (twierdzenie odwrotne do twierdzenia Talesa, potem podobieństwo). Czworokąt, który ma parę przeciwległych boków równoległych i równych, jest równoległobokiem.'
parts:
  - label: 'Trójkąt $ABC$'
    task: 'KL'
    steps:
      - eq: '\frac{\lvert BK \rvert}{\lvert BA \rvert} = \frac{\lvert BL \rvert}{\lvert BC \rvert} = \frac{1}{2}'
        note: 'Punkty $K$ i $L$ są środkami boków $BA$ i $BC$.'
        op: 'Stosujemy twierdzenie odwrotne do twierdzenia Talesa i podobieństwo $\triangle BKL \sim \triangle BAC$'
        why: 'Równe stosunki na ramionach kąta $B$ dają $KL \parallel AC$. Wtedy trójkąty $BKL$ i $BAC$ mają wspólny kąt $B$ i równe kąty odpowiadające, więc są podobne w skali $\frac{1}{2}$ – stąd $KL$ to połowa $AC$.'
    final: 'KL \parallel AC \quad \text{oraz} \quad \lvert KL \rvert = \frac{1}{2} \lvert AC \rvert'
  - label: 'Trójkąt $ADC$'
    task: 'NM'
    steps:
      - eq: '\frac{\lvert DN \rvert}{\lvert DA \rvert} = \frac{\lvert DM \rvert}{\lvert DC \rvert} = \frac{1}{2}'
        note: 'Punkty $N$ i $M$ są środkami boków $DA$ i $DC$.'
        op: 'Powtarzamy to samo rozumowanie w kącie $D$'
        why: 'Odcinek $NM$ łączy środki dwóch boków drugiego trójkąta, opartego na tej samej przekątnej $AC$.'
    final: 'NM \parallel AC \quad \text{oraz} \quad \lvert NM \rvert = \frac{1}{2} \lvert AC \rvert'
  - label: 'Wniosek'
    steps:
      - eq: 'KL \parallel AC \parallel NM, \qquad \lvert KL \rvert = \frac{1}{2} \lvert AC \rvert = \lvert NM \rvert'
        op: 'Porównujemy odcinki $KL$ i $NM$'
        why: 'Dwie proste równoległe do tej samej prostej $AC$ są równoległe do siebie. Czworokąt jest wypukły, więc $B$ i $D$ – a z nimi odcinki $KL$ i $NM$ – leżą po przeciwnych stronach prostej $AC$ i nie nakładają się. Oba odcinki to połowy tego samego $AC$, więc są równe.'
    final: 'KL \parallel NM \quad \text{oraz} \quad \lvert KL \rvert = \lvert NM \rvert'
result: 'Czworokąt $KLMN$ ma parę przeciwległych boków równoległych i równej długości ($KL$ oraz $NM$), więc jest równoległobokiem dla każdego czworokąta wypukłego $ABCD$. Hipoteza została udowodniona.'
```

## Sprawdź się

```quiz
title: 'Sprawdź swoje wyczucie badawcze'
questions:
  - question: 'Uczeń sprawdził w arkuszu kalkulacyjnym pewną hipotezę dotyczącą wszystkich liczb całkowitych dodatnich $n$ dla wartości od $n = 1$ do $n = 10\,000$ i we wszystkich przypadkach otrzymał zgodność. Jaki wniosek może rzetelnie wpisać do raportu?'
    options:
      - text: 'Hipoteza została udowodniona, ponieważ $10\,000$ prób wyklucza przypadek.'
        feedback: 'Skończona liczba sprawdzonych przypadków nigdy nie jest dowodem zdania ogólnego o nieskończenie wielu liczbach – nawet po milionie udanych prób kolejny przypadek może obalić wzór.'
      - text: 'Hipoteza jest z pewnością fałszywa, bo arkusz nie sprawdził liczb większych od $10\,000$.'
        feedback: 'Brak dowodu nie oznacza fałszu! Hipoteza może być prawdziwa – po prostu testy numeryczne nie rozstrzygają jej prawdziwości dla nieskończenie wielu liczb.'
      - text: 'Hipoteza przeszła testy dla $1 \le n \le 10\,000$, co czyni ją wiarygodnym przypuszczeniem, ale do jej udowodnienia nadal potrzebne jest ogólne rozumowanie dla każdego $n$.'
        correct: true
      - text: 'Wystarczy sprawdzić dodatkowo jedną bardzo dużą liczbę, np. $n = 1\,000\,000$, aby zakończyć dowód.'
        feedback: 'Dodanie jednej dużej liczby nadal daje tylko skończony zbiór przykładów – nie obejmuje nieskończenie wielu pozostałych liczb.'
    explanation: |
      Eksperyment w arkuszu kalkulacyjnym doskonale wspiera stawianie hipotez i wyłapywanie wczesnych kontrprzykładów, jednak twierdzenie o wszystkich liczbach całkowitych dodatnich wymaga dowodu ogólnego, który obejmuje każde $n$ jednocześnie.
  - question: 'Która para liczb jest poprawnym kontrprzykładem dla fałszywej hipotezy: *„Dla każdych dwóch liczb rzeczywistych dodatnich $a$ i $b$ zachodzi równość $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$”*?'
    options:
      - text: '$a = 9$ oraz $b = 16$'
        correct: true
      - text: '$a = 0$ oraz $b = 4$'
        feedback: 'Po pierwsze liczba $a = 0$ nie jest dodatnia (nie spełnia założenia!), a po drugie dla $a = 0$ i $b = 4$ równość akurat zachodzi: $\sqrt{4} = 0 + 2$.'
      - text: '$a = -4$ oraz $b = 9$'
        feedback: 'Kontrprzykład musi spełniać wszystkie założenia hipotezy – liczba $a = -4$ nie jest dodatnia, a ponadto $\sqrt{-4}$ nie istnieje w zbiorze liczb rzeczywistych.'
      - text: '$a = 0$ oraz $b = 0$'
        feedback: 'Liczby zerowe nie spełniają założenia „liczby dodatnie”, a dla $a = 0$ i $b = 0$ obie strony są równe $0$.'
    explanation: |
      Liczby $a = 9$ oraz $b = 16$ są dodatnie, więc spełniają założenia hipotezy. Obliczamy lewą stronę badanej równości:

      $$
      L = \sqrt{9 + 16}
      $$

      $$
      L = \sqrt{25}
      $$

      $$
      L = 5
      $$

      Teraz obliczamy prawą stronę dla tych samych liczb $a = 9$ i $b = 16$:

      $$
      P = \sqrt{9} + \sqrt{16}
      $$

      $$
      P = 3 + 4
      $$

      $$
      P = 7
      $$

      Ponieważ $5 \neq 7$, para $(9, 16)$ natychmiast obala tę hipotezę.
  - question: 'Który sposób użycia programu GeoGebra jest najbardziej wartościowy na etapie stawiania i sprawdzania hipotezy geometrycznej?'
    options:
      - text: 'Narysowanie jednego sztywnego trójkąta równobocznego i odczytanie na nim pomiarów.'
        feedback: 'Trójkąt równoboczny to bardzo szczególny przypadek – ma wiele własności, które w ogóle nie zachodzą dla dowolnych trójkątów!'
      - text: 'Wklejenie zrzutu ekranu z zaokrąglonymi pomiarami kątów zamiast napisania dowodu.'
        feedback: 'Pomiary cyfrowe są przybliżone i dotyczą pojedynczych rysunków – pomagają odkryć hipotezę, ale jej nie dowodzą.'
      - text: 'Ręczne ustawienie punktów na oko tak, aby wynik na ekranie zgadzał się z oczekiwaną liczbą.'
        feedback: 'Ręczne dopasowanie „na oko” łamie założenia konstrukcji i prowadzi do fałszywych wniosków.'
      - text: 'Zbudowanie konstrukcji ściśle z zachowaniem założeń i dynamiczne przeciąganie wierzchołków, aby sprawdzić, czy badana własność pozostaje niezmiennikiem dla różnych kształtów figury.'
        correct: true
    explanation: |
      Dynamiczne przeciąganie wierzchołków w GeoGebrze (z zachowaniem relacji konstrukcyjnych, takich jak równoległość czy środki boków) pozwala w kilka sekund przetestować figury ostrokątne, prostokątne i rozwartokątne oraz szybko odróżnić prawdziwy niezmiennik od zbiegu okoliczności.
  - question: 'Badamy hipotezę: *„Jeśli iloczyn $ab$ dwóch liczb rzeczywistych jest dodatni, to obie liczby $a$ i $b$ są dodatnie”*. Która ocena jest w pełni poprawna?'
    options:
      - text: 'Hipoteza jest prawdziwa, ponieważ iloczyn dwóch liczb dodatnich jest zawsze dodatni.'
        feedback: 'To zdanie opisuje kierunek odwrotny (z $a > 0$ i $b > 0$ wynika $ab > 0$). Hipoteza pyta o wniosek w drugą stronę – sprawdź liczby ujemne!'
      - text: 'Hipoteza jest fałszywa, a poprawnym kontrprzykładem jest para $a = -2$ oraz $b = -3$, ponieważ spełnia założenie $ab = 6 > 0$, ale obie liczby są ujemne.'
        correct: true
      - text: 'Hipoteza jest fałszywa, a poprawnym kontrprzykładem jest para $a = -2$ oraz $b = 3$.'
        feedback: 'Dla $a = -2$ i $b = 3$ iloczyn wynosi $ab = -6 < 0$, więc ta para nie spełnia założenia hipotezy ($ab > 0$) i nie może być kontrprzykładem.'
      - text: 'Hipoteza jest prawdziwa pod warunkiem, że $a \neq b$.'
        feedback: 'Para $a = -2$ i $b = -3$ spełnia warunek $a \neq b$ oraz założenie $ab = 6 > 0$, a nadal obala tezę.'
    explanation: |
      Kontrprzykład musi **spełniać założenie** ($ab > 0$) i jednocześnie **łamać tezę** (nieprawda, że $a > 0$ i $b > 0$). Dla pary $a = -2$, $b = -3$ mamy:

      $$
      a \cdot b = (-2) \cdot (-3) = 6 > 0
      $$

      Założenie jest spełnione, lecz obie liczby są ujemne, więc hipoteza jest fałszywa.
```

## Podsumowanie

- **Odkrywanie a dowodzenie:** przykłady liczbowe, arkusz kalkulacyjny i GeoGebra służą do dostrzegania prawidłowości i stawiania hipotez, lecz nawet tysiące zgodnych prób nie zastępują ogólnego dowodu.
- **Siła jednego kontrprzykładu:** aby obalić zdanie ogólne, wystarczy jeden konkretny obiekt spełniający **wszystkie założenia** i łamiący **tezę** – najlepiej szukać go wśród przypadków brzegowych (zero, liczby ujemne, ułamki z przedziału $(0, 1)$, figury rozwartokątne).
- **Naprawa fałszywej hipotezy:** wykrycie kontrprzykładu nie kończy pracy badawczej – analiza przyczyny błędu (np. znaku różnicy $L - P$) często prowadzi do sformułowania i udowodnienia mocnego, prawdziwego twierdzenia przy doprecyzowanych założeniach.
- **Świadome narzędzia cyfrowe:** w algebrze i arytmetyce arkusz lub Python szybko budują tabele danych, a w geometrii GeoGebra pozwala badać niezmienniki podczas dynamicznego przeciągania wierzchołków – zawsze z pamięcią o zaokrągleniach i skończoności prób.
- **Raport badawczy:** jasna prezentacja projektu zawiera problem badawczy, zapis eksperymentu, precyzyjną treść hipotezy oraz kompletny dowód albo udokumentowany kontrprzykład.
