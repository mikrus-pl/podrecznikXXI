---
title: "Szereg geometryczny i znak sumy Σ: kiedy nieskończona suma daje skończoną liczbę?"
requirements: ["VI.2"]
minutes: 45
status: szkic
goals:
  - odczytasz i zapiszesz skończone oraz nieskończone sumy za pomocą znaku sumy Σ,
  - zbadasz zbieżność szeregu geometrycznego na podstawie warunku dla jego ilorazu,
  - wyprowadzisz i zastosujesz wzór na sumę zbieżnego szeregu geometrycznego w zadaniach algebraicznych, geometrycznych i przy zamianie ułamków okresowych,
  - rozwiążesz równania i zadania z parametrem zawierające nieskończony szereg geometryczny, kontrolując dziedzinę zbieżności.
keywords: [szereg geometryczny, znak sumy sigma, zbieżność szeregu, suma szeregu geometrycznego, sumy częściowe, ułamek okresowy, ciąg geometryczny]
---

## Paradoks biegacza – czy nieskończenie wiele liczb może dać skończoną sumę?

W fizyce, finansach i informatyce często pojawiają się procesy trwające w nieskończoność, które mimo to dają skończony wynik. Tak działa droga odbijającej się piłki, wartość renty wieczystej albo zamiana ułamka dziesiętnego okresowego na ułamek zwykły. Zrozumienie, kiedy nieskończona suma ma skończoną wartość, otwiera drogę do opisu wszystkich takich zjawisk jednym prostym wzorem.

Zacznijmy od słynnego starożytnego **paradoksu** (czyli pozornej sprzeczności logicznej), znanego jako paradoks Zenona z Elei. Wyobraź sobie bieżnię o długości $1\text{ m}$ oraz biegacza, który w pierwszym kroku pokonuje połowę trasy ($\frac{1}{2}\text{ m}$). W drugim kroku pokonuje połowę **pozostałego** odcinka ($\frac{1}{4}\text{ m}$), w trzecim połowę reszty ($\frac{1}{8}\text{ m}$), i tak bez końca.

Nie potrafimy dodać nieskończenie wielu liczb naraz, dlatego badamy kolejne **sumy częściowe** $S_1, S_2, S_3, \dots$ – czyli zwykłe, skończone sumy pierwszego, dwóch pierwszych, trzech pierwszych itd. składników. Po $n$ krokach przebyta droga wynosi $S_n = 1 - \frac{1}{2^n}\text{ m}$, a do mety brakuje dokładnie $\frac{1}{2^n}\text{ m}$.

Zanim wyprowadzimy ogólny wzór, obejrzyj te sumy częściowe jako kolejne kawałki kwadratu o polu $1$.

```scene
model: matematyka/szereg-geometryczny-kwadrat
title: 'Połowa, połowa reszty, połowa reszty…'
caption: 'Kwadrat o polu 1: każdy nowy kawałek to połowa tego, co jeszcze zostało (przerywana ramka). Pod spodem bieżnia 1 m z sumą Sₙ. Przycisk w scenie dokłada kawałek.'
height: 450
params: { tryb: kwadrat }
controls:
  - { id: n, label: 'Liczba kawałków n', type: slider, min: 1, max: 12, step: 1, value: 1 }
steps:
  - title: Pierwszy krok – połowa
    text: 'Pierwszy krok biegacza to połowa trasy, a w kwadracie – połowa pola: $S_1 = \frac{1}{2}$. Do mety brakuje drugiej połowy.'
    focus: kawalki
    state: { n: 1 }
  - title: Połowa reszty
    text: 'Drugi kawałek to połowa **reszty**, czyli $\frac{1}{4}$. Razem $\frac{3}{4}$, a brakuje $\frac{1}{4}$ – tyle samo, ile ma ostatni kawałek.'
    focus: reszta
    state: { n: 2 }
  - title: Reszta zawsze równa ostatniemu kawałkowi
    text: 'Po czterech krokach zamalowane jest $\frac{15}{16}$. Każdy krok dzieli resztę na dwie równe części: jedną zamalowujemy, druga zostaje. Dlatego $S_n = 1 - \frac{1}{2^n}$.'
    state: { n: 4 }
  - title: Coraz bliżej mety
    text: 'Po ośmiu krokach brakuje $\frac{1}{256}$. Kawałki nigdy nie wyjdą poza kwadrat, więc suma nigdy nie przekroczy $1$, a brakujące $\frac{1}{2^n}$ dąży do zera.'
    focus: bieznia
    state: { n: 8 }
  - title: Twoja kolej
    text: 'Klikaj „Dodaj połowę reszty”. Ile kroków trzeba, żeby do mety brakowało mniej niż $\frac{1}{1000}$ trasy?'
    state: { n: 3 }
parts:
  - id: kawalki
    name: Kawałki 1/2, 1/4, 1/8, …
    text: 'Kawałek numer $k$ ma pole $\frac{1}{2^k}$ – połowę poprzedniego.'
  - id: reszta
    name: Reszta
    text: 'Niezamalowana część po $n$ krokach ma pole $\frac{1}{2^n}$ – dokładnie tyle co ostatni kawałek.'
  - id: bieznia
    name: Bieżnia 0–1
    text: 'Ta sama suma na odcinku: biegacz po $n$ krokach stoi w punkcie $S_n = 1 - \frac{1}{2^n}$.'
  - id: przycisk
    name: Dodaj połowę reszty
    text: 'Dokłada kolejny kawałek; po dwunastym zaczyna od nowa.'
```

Zsumuj kolejno przebyte odcinki po jednym, dwóch, trzech i czterech krokach:

- po $1$ kroku łączna droga wynosi $S_1 = \frac{1}{2}\text{ m}$, więc do mety brakuje dokładnie $\frac{1}{2}\text{ m}$;
- po $2$ krokach łączna droga wynosi $S_2 = \frac{1}{2} + \frac{1}{4}$, czyli $\frac{3}{4}\text{ m}$, więc do mety brakuje $\frac{1}{4}\text{ m}$;
- po $3$ krokach łączna droga wynosi $S_3 = \frac{3}{4} + \frac{1}{8}$, czyli $\frac{7}{8}\text{ m}$, więc do mety brakuje $\frac{1}{8}\text{ m}$;
- po $4$ krokach łączna droga wynosi $S_4 = \frac{7}{8} + \frac{1}{16}$, czyli $\frac{15}{16}\text{ m}$, więc do mety brakuje $\frac{1}{16}\text{ m}$.

Gdy liczba kroków $n$ rośnie bez ograniczeń, brakujący odcinek $\frac{1}{2^n}$ staje się dowolnie mały i dąży do zera. Przebyta droga $S_n$ zbliża się wtedy dowolnie blisko do liczby $1$, nigdy jej nie przekraczając. Liczbę, do której zbliżają się kolejne sumy częściowe, nazywamy ich **granicą**.

Zupełnie inaczej zachowuje się dodawanie $1 + 2 + 4 + 8 + \dots$, gdzie kolejne sumy częściowe ($1, 3, 7, 15, \dots$) rosną bez końca. Znanego z poziomu podstawowego wzoru na sumę ciągu geometrycznego wolno użyć tylko dla **skończonej** liczby składników.

W praktyce spotykamy jednak sumy o **nieskończenie wielu** składnikach. Pojawiają się przy **ułamkach dziesiętnych okresowych** (ułamkach z nieskończenie powtarzającą się grupą cyfr, np. $0{,}(3) = 0{,}3 + 0{,}03 + 0{,}003 + \dots$) oraz przy **fraktalach** (figurach z nieskończenie wielu pomniejszonych kopii samych siebie). Aby nadać takim sumom ścisły sens liczbowy, łączymy wzór na sumę ciągu geometrycznego z pojęciem granicy ciągu.

```recap
title: Zanim zaczniesz – przypomnij sobie trzy fundamenty z poziomu podstawowego
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć wzory na ciąg geometryczny, własności potęg lub wartość bezwzględną.
tabs:
  - label: Ciąg geometryczny i suma skończona
    text: 'W ciągu geometrycznym $(a_n)$ każdy kolejny wyraz powstaje przez pomnożenie poprzedniego przez stały iloraz $q$: wzór ogólny to $a_n = a_1 \cdot q^{n-1}$. Dla $q \neq 1$ suma pierwszych $n$ wyrazów wynosi $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$, natomiast dla $q = 1$ suma wynosi $S_n = n \cdot a_1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-geometryczny
    linkLabel: Wróć do ciągu geometrycznego
  - label: Potęgi liczb ułamkowych i ujemnych
    text: 'Podnosząc ułamek właściwy (mniejszy od $1$ co do wartości bezwzględnej) do coraz większej potęgi naturalnej, otrzymujemy coraz mniejsze liczby, np. $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ i $\left(\frac{1}{2}\right)^{10} = \frac{1}{1024}$. Potęga liczby ujemnej zmienia znak co wykładnik: parzysty wykładnik daje wynik dodatni, a nieparzysty ujemny.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Wartość bezwzględna jako odległość
    text: 'Nierówność $\lvert q \rvert < 1$ oznacza, że odległość liczby $q$ od zera na osi liczbowej jest mniejsza od $1$. Równoważnie zapisujemy ten warunek jako podwójną nierówność $-1 < q < 1$, czyli $q \in (-1;\; 1)$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do wartości bezwzględnej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wzór na sumę $n$ wyrazów ciągu geometrycznego $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ zależy od $n$ wyłącznie poprzez potęgę $q^n$. Gdy iloraz $q$ leży wewnątrz przedziału $(-1;\; 1)$ (czyli $\lvert q \rvert < 1$), wyrażenie $q^n$ dąży do zera i z sumy skończonej wyłania się prosty wzór na sumę nieskończoną.'
```

## Znak sumy sigma – zwięzły zapis długich i nieskończonych sum

Zanim przejdziemy do badania nieskończonych sum, poznaj wygodny symbol matematyczny używany w całej matematyce wyższej, fizyce i informatyce: wielką grecką literę **sigma** ($\Sigma$). Służy ona do zwięzłego zapisywania sumy wyrazów tworzonych według jednego wzoru.

Rozważ skończoną sumę czterech wyrazów ciągu geometrycznego:

$$
2 + 6 + 18 + 54
$$

Każdy składnik tej sumy powstaje ze wzoru $a_k = 2 \cdot 3^{k-1}$ przez podstawienie kolejnych liczb naturalnych $k = 1, 2, 3, 4$:
- dla $k = 1$ otrzymujemy $2 \cdot 3^0 = 2$;
- dla $k = 2$ otrzymujemy $2 \cdot 3^1 = 6$;
- dla $k = 3$ otrzymujemy $2 \cdot 3^2 = 18$;
- dla $k = 4$ otrzymujemy $2 \cdot 3^3 = 54$.

Zamiast wypisywać wszystkie składniki z wielokropkiem, zapisujemy tę sumę krótko:

$$
\sum_{k=1}^{4} 2 \cdot 3^{k-1} = 2 + 6 + 18 + 54
$$

Pod symbolem $\sum$ wpisujemy **indeks startowy** ($k = 1$), nad symbolem **indeks końcowy** ($4$), a po prawej stronie **wzór ogólny składnika** zależny od $k$. Litera będąca indeksem sumowania pełni rolę zwykłego licznika – zapisy $\sum_{k=1}^{4} 2 \cdot 3^{k-1}$ oraz $\sum_{n=1}^{4} 2 \cdot 3^{n-1}$ oznaczają dokładnie tę samą liczbę $80$.

Numerację można też rozpocząć od zera: ta sama suma zapisana od $k = 0$ ma postać $\sum_{k=0}^{3} 2 \cdot 3^{k}$. Dla $k = 0, 1, 2, 3$ wyrażenie $2 \cdot 3^k$ daje kolejno te same składniki: $2, 6, 18, 54$.

Zwróć też uwagę na różnicę między dwoma pojęciami, które uczniowie często mylą. **Ciąg** to uporządkowana lista oddzielnych liczb, na przykład $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$ (oddzielamy je przecinkami). **Szereg** to nieskończone dodawanie kolejnych wyrazów tego ciągu: $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots$ (łączymy je znakami plus).

Gdy składników jest nieskończenie wiele, nad symbolem $\sum$ wpisujemy znak nieskończoności $\infty$:

$$
\sum_{n=1}^{\infty} a_1 q^{n-1} = a_1 + a_1 q + a_1 q^2 + a_1 q^3 + \dots
$$

```callout
kind: definicja
title: Szereg geometryczny i ciąg sum częściowych
text: |
  **Szeregiem geometrycznym** o pierwszym wyrazie $a_1$ i ilorazie $q$ nazywamy nieskończoną sumę wyrazów ciągu geometrycznego:

  $$
  \sum_{n=1}^{\infty} a_1 q^{n-1} = a_1 + a_1 q + a_1 q^2 + \dots
  $$

  Dla każdej liczby naturalnej $n \ge 1$ definiujemy **$n$-tą sumę częściową** jako sumę pierwszych $n$ składników szeregu:

  $$
  S_n = \sum_{k=1}^{n} a_1 q^{k-1} = a_1 + a_1 q + \dots + a_1 q^{n-1}
  $$

  Mówimy, że szereg geometryczny jest **zbieżny**, jeśli ciąg jego sum częściowych $(S_n)$ zbliża się do jednej skończonej liczby $S = \lim_{n \to \infty} S_n$ (ma skończoną granicę właściwą). Liczbę $S$ nazywamy wówczas **sumą szeregu geometrycznego**. Jeśli ciąg $(S_n)$ ucieka do nieskończoności albo waha się bez zatrzymania (nie ma skończonej granicy), szereg nazywamy **rozbieżnym**.
```

```callout
kind: wskazowka
title: Niezawodny sposób na odczytanie pierwszego wyrazu i ilorazu z zapisu sigma
text: |
  W zadaniach indeks sumowania nie zawsze startuje od $n = 1$ (często zaczyna się od $n = 0$ albo $n = 2$). Aby uniknąć pomyłki, **zawsze wypisz jawnie pierwsze dwa lub trzy składniki szeregu**, podstawiając kolejne wartości indeksu startowego. Pierwszy wypisany składnik to szukany wyraz początkowy $a_1$, a iloraz drugiego składnika przez pierwszy (jeśli pierwszy wyraz jest różny od zera) to szukany iloraz $q$.
```

## Kiedy szereg geometryczny jest zbieżny? Wyprowadzenie wzoru na sumę

Nie każda nieskończona suma daje skończoną liczbę. O tym, czy szereg geometryczny (o niezerowym pierwszym wyrazie $a_1 \neq 0$) jest zbieżny, decyduje wyłącznie jego iloraz $q$.

Jeśli wartość bezwzględna ilorazu jest mniejsza od $1$ (zapisujemy $\lvert q \rvert < 1$, czyli $-1 < q < 1$), to każdy kolejny składnik jest mniejszy od poprzedniego pod względem wielkości, niezależnie od znaku. Jeśli natomiast $\lvert q \rvert \ge 1$, składniki nie maleją do zera i sumy częściowe nie potrafią zatrzymać się przy żadnej liczbie.

Sprawdźmy te zachowania najpierw na pięciu konkretnych wartościach ilorazu $q$ dla szeregu o pierwszym wyrazie $a_1 = 1$:

- **Przypadek 1 ($q = \frac{1}{2}$):** składniki to $1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$. Wyrazy maleją bardzo szybko, a potęga $\left(\frac{1}{2}\right)^n$ dąży do $0$, więc sumy częściowe dążą do skończonej liczby $2$.
- **Przypadek 2 ($q = -\frac{1}{3}$):** składniki to $1, -\frac{1}{3}, \frac{1}{9}, -\frac{1}{27}, \dots$. To przykład **szeregu naprzemiennego** (znaki kolejnych składników zmieniają się na przemian: plus, minus, plus, minus). Odległość potęgi $\left(-\frac{1}{3}\right)^n$ od zera wynosi $\frac{1}{3^n}$ i dąży do $0$, więc sumy częściowe zbliżają się z obu stron do liczby $\frac{3}{4}$.
- **Przypadek 3 ($q = 1$):** składniki to $1, 1, 1, 1, \dots$. Suma częściowa wynosi $S_n = n$, co dąży do $+\infty$ – szereg jest rozbieżny.
- **Przypadek 4 ($q = -1$):** składniki to $1, -1, 1, -1, \dots$. Kolejne sumy częściowe to $S_1 = 1$, $S_2 = 0$, $S_3 = 1$, $S_4 = 0$ i tak bez końca. Ciąg sum częściowych skacze między liczbami $1$ i $0$, więc **nie ma granicy** – szereg jest rozbieżny.
- **Przypadek 5 ($q = 2$ lub $q = -2$):** kolejne wyrazy mają coraz większe wartości bezwzględne ($1, 2, 4, 8, \dots$ albo $1, -2, 4, -8, \dots$). Ciąg sum częściowych ucieka coraz dalej od zera – szereg jest rozbieżny.

Przetestuj te pięć przypadków i wartości pośrednie na interaktywnym wykresie sum częściowych.

```scene
model: matematyka/szereg-geometryczny-kwadrat
title: 'Sumy częściowe dla różnych ilorazów q'
caption: 'Fioletowe punkty to sumy S₁, S₂, S₃, …, niebieskie strzałki – kolejne składniki. Przerywana linia to suma S = a₁/(1 − q), gdy |q| < 1. Pod spodem oś ilorazu q z przedziałem zbieżności (−1; 1). Strzałka przy brzegu – suma poza rysunkiem.'
height: 470
params: { tryb: szereg, a1: 1, ile: 12, ymin: -0.6, ymax: 2.6 }
controls:
  - { id: q, label: 'Iloraz q', type: slider, min: -1.2, max: 1.2, step: 0.05, value: 0.5 }
steps:
  - title: 'q = 1/2: sumy rosną do 2'
    text: 'Składniki $1, \frac{1}{2}, \frac{1}{4}, \dots$ są coraz krótsze, a sumy zbliżają się do linii $S = \frac{1}{1 - \frac{1}{2}} = 2$ – jak biegacz do mety.'
    focus: sumy
    state: { q: 0.5 }
  - title: 'q = −1/3: skoki w górę i w dół'
    text: 'Składniki zmieniają znak, więc strzałki skaczą raz w górę, raz w dół. Każda jest jednak trzy razy krótsza od poprzedniej i sumy zbliżają się z obu stron do $\frac{3}{4}$.'
    focus: skladniki
    state: { q: -0.3333333333 }
  - title: 'q = 1: suma rośnie bez końca'
    text: 'Same jedynki: $S_n = n$. Strzałki się nie skracają, więc sumy uciekają w górę – szereg jest rozbieżny.'
    state: { q: 1 }
  - title: 'q = −1: wahadło'
    text: 'Sumy skaczą $1, 0, 1, 0, \dots$ – nie zbliżają się do żadnej liczby. Szereg jest rozbieżny, choć sumy nie rosną.'
    state: { q: -1 }
  - title: 'q = 2: wzór kłamie'
    text: 'Strzałki rosną, sumy wychodzą poza rysunek. Wzór $\frac{a_1}{1 - q}$ dałby tu $-1$ – sumę samych liczb dodatnich równą $-1$. Dla $\lvert q \rvert \ge 1$ wzoru nie wolno użyć.'
    focus: przedzial
    state: { q: 2 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak $q$ i obserwuj trójkąt na osi ilorazu. Przy jakich $q$ sumy dochodzą do linii $S$ najszybciej, a przy jakich najwolniej?'
    state: { q: 0.75 }
parts:
  - id: sumy
    name: Sumy częściowe Sₙ
    text: 'Punkt nad numerem $n$ to suma pierwszych $n$ składników.'
  - id: skladniki
    name: Składniki a₁qⁿ⁻¹
    text: 'Strzałka od $S_{n-1}$ do $S_n$ ma długość $\lvert a_1 q^{n-1} \rvert$ – przy $\lvert q \rvert < 1$ coraz krótsza.'
  - id: granica
    name: 'Suma S = a₁/(1 − q)'
    text: 'Granica sum częściowych – rysowana tylko wtedy, gdy istnieje ($\lvert q \rvert < 1$).'
  - id: przedzial
    name: Oś ilorazu q
    text: 'Szereg o $a_1 \neq 0$ jest zbieżny dokładnie dla $q \in (-1;\; 1)$ – zaznaczony przedział; końce nie należą.'
```

Pięć powyższych prób ujawnia ogólną zasadę dla $a_1 \neq 0$. O zbieżności szeregu decyduje zachowanie potęgi $q^n$ we wzorze na sumę częściową. Gdy $\lvert q \rvert < 1$, ciąg $(q^n)$ dąży do zera, co zapewnia skończoną granicę sum częściowych.

Gdy natomiast $\lvert q \rvert \ge 1$ (przy $a_1 \neq 0$), szereg jest zawsze rozbieżny. Dla $q = 1$ sumy $S_n = n \cdot a_1$ dążą do $+\infty$ lub $-\infty$. Dla $q > 1$ oraz $q \le -1$ ciąg $(q^n)$ nie ma skończonej granicy, więc ciąg $(S_n)$ także nie zbiega do żadnej liczby. Przeprowadźmy teraz formalne wyprowadzenie wzoru na sumę.

```derivation
title: Wzór na sumę zbieżnego szeregu geometrycznego
intro: 'Rozważamy szereg geometryczny o niezerowym pierwszym wyrazie $a_1 \neq 0$ i ilorazie $q$ spełniającym warunek zbieżności $\lvert q \rvert < 1$ (w szczególności $q \neq 1$). Wyznaczymy granicę ciągu sum częściowych $(S_n)$.'
task: 'S = \lim_{n \to \infty} S_n'
idea: 'Suma szeregu to nie „dodanie nieskończenie wielu liczb”, tylko granica sum częściowych $S_n$ – liczba, do której zbliżają się sumy coraz dłuższych początków szeregu. Wzór na $S_n$ znamy; jedyną częścią zależną od $n$ jest w nim $q^n$, a przy $\lvert q \rvert < 1$ potęgi $q^n$ maleją do zera, bo każde mnożenie przez $q$ zmniejsza wartość bezwzględną.'
steps:
  - text: 'Z $\lvert q \rvert < 1$ wynika $q \neq 1$, więc wolno użyć wzoru na sumę $n$ pierwszych wyrazów:'
    eq: 'S_n = a_1 \cdot \frac{1 - q^n}{1 - q}'
    op: 'Przechodzimy do granicy przy $n \to \infty$'
    why: 'Z definicji suma szeregu $S$ to granica ciągu sum częściowych $(S_n)$ – to, do czego zbliżają się sumy coraz większej liczby wyrazów.'
  - eq: 'S = \lim_{n \to \infty} \left( a_1 \cdot \frac{1 - q^n}{1 - q} \right)'
    op: 'Wyłączamy przed granicę czynnik $\frac{a_1}{1 - q}$'
    why: '$a_1$ i $1 - q$ nie zależą od $n$, a $1 - q \neq 0$. Gdy każdy wyraz ciągu pomnożymy przez tę samą liczbę, granica też się przez nią mnoży – to twierdzenie o granicy iloczynu stałej i ciągu.'
  - eq: 'S = \frac{a_1}{1 - q} \cdot \lim_{n \to \infty} (1 - q^n)'
    op: 'Korzystamy z $\lim_{n \to \infty} q^n = 0$ dla $\lvert q \rvert < 1$'
    why: 'Każde kolejne mnożenie przez $q$ zmniejsza wartość bezwzględną: dla $q = \frac{1}{2}$ mamy $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$ – potęgi zbliżają się do zera dowolnie blisko. Granica różnicy to różnica granic: $1 - 0$.'
  - eq: 'S = \frac{a_1}{1 - q} \cdot (1 - 0)'
    op: 'Mnożymy przez $1$'
final: 'S = \frac{a_1}{1 - q}'
result: 'Dla każdego szeregu geometrycznego z $\lvert q \rvert < 1$ ciąg sum częściowych jest zbieżny, a suma szeregu wynosi $S = \frac{a_1}{1 - q}$. We wzorze zostaje tylko pierwszy wyraz i iloraz – $n$ zniknęło razem z $q^n$.'
```

```callout
kind: definicja
title: Warunek zbieżności i wzór na sumę szeregu geometrycznego
text: |
  Szereg geometryczny $\sum_{n=1}^{\infty} a_1 q^{n-1}$ o niezerowym pierwszym wyrazie ($a_1 \neq 0$) jest **zbieżny wtedy i tylko wtedy, gdy**:

  $$
  \lvert q \rvert < 1 \qquad \text{(czyli } -1 < q < 1\text{)}
  $$

  Wówczas suma tego szeregu wynosi:

  $$
  S = \frac{a_1}{1 - q}
  $$

  *Uwaga o przypadku szczególnym:* gdy $a_1 = 0$, wszystkie wyrazy szeregu są zerami, więc każda suma częściowa wynosi $S_n = 0$ i szereg jest zawsze zbieżny do sumy $S = 0$ dla dowolnego $q \in \mathbb{R}$.
```

```callout
kind: uwaga
title: Pułapka bezmyślnego podstawiania – dlaczego warunek zbieżności sprawdzamy ZAWSZE przed wzorem?
text: |
  Sprawdź, do jakiego absurdu prowadzi pominięcie warunku $\lvert q \rvert < 1$. Rozważ szereg $1 + 2 + 4 + 8 + 16 + \dots$, w którym $a_1 = 1$ oraz $q = 2$. Jeśli bez sprawdzenia zbieżności podstawisz liczby $a_1 = 1$ i $q = 2$ do wzoru $\frac{a_1}{1 - q}$, otrzymasz:

  $$
  \frac{1}{1 - 2} = -1
  $$

  Suma samych liczb dodatnich miałaby być równa $-1$! Ten sprzeczny wynik powstał dlatego, że dla $q = 2$ nie zachodzi warunek $\lvert q \rvert < 1$, więc potęga $2^n$ nie dąży do zera i wzór $S = \frac{a_1}{1 - q}$ w ogóle **nie obowiązuje**.
```

```match
title: Dopasuj szereg geometryczny do jego statusu zbieżności lub wartości sumy
pairs:
  - { left: '$4 + 2 + 1 + \frac{1}{2} + \dots$', right: 'Zbieżny, suma wynosi $8$' }
  - { left: '$3 - 1 + \frac{1}{3} - \frac{1}{9} + \dots$', right: 'Zbieżny, suma wynosi $\frac{9}{4}$' }
  - { left: '$5 - 5 + 5 - 5 + \dots$', right: 'Rozbieżny (iloraz $q = -1$, sumy skaczą między $5$ i $0$)' }
  - { left: '$2 + 3 + \frac{9}{2} + \frac{27}{4} + \dots$', right: 'Rozbieżny (iloraz $q = \frac{3}{2}$ przekracza $1$)' }
```

## Zastosowania szeregu geometrycznego: ułamki okresowe i równania ze zmienną w ilorazie

Wzór na sumę zbieżnego szeregu geometrycznego rozwiązuje dwa klasyczne problemy. Pierwszym jest dokładna zamiana ułamków dziesiętnych okresowych na ułamki zwykłe. Drugim jest rozwiązywanie równań, w których niewiadoma występuje wewnątrz nieskończonej sumy.

Zobacz najpierw, jak zapisać ułamek okresowy $0{,}2(7)$ jako ułamek zwykły bez zgadywania regułek pamięciowych.

```derivation
title: 'Przykład 1: Ułamek okresowy jako szereg'
intro: 'Zapisz ułamek dziesiętny okresowy $0{,}2(7)$ w postaci nieskracalnego ułamka zwykłego.'
idea: '$0{,}2(7) = 0{,}27777\dots$ to $0{,}2$ i jeszcze nieskończenie wiele siódemek: $0{,}07 + 0{,}007 + \dots$ Każdy kolejny składnik jest dziesięć razy mniejszy od poprzedniego – to szereg geometryczny, którego sumę umiemy policzyć. Początkowe $0{,}2$ do niego nie pasuje, więc dodajemy je osobno.'
parts:
  - label: 'Suma siódemek'
    task: '0{,}2(7) = 0{,}2 + 0{,}07 + 0{,}007 + 0{,}0007 + \dots'
    steps:
      - eq: 'a_1 = 0{,}07 = \frac{7}{100}, \qquad q = \frac{0{,}007}{0{,}07} = \frac{1}{10}'
        op: 'Podstawiamy do wzoru $S = \frac{a_1}{1 - q}$'
        why: 'Iloraz to liczba, przez którą mnożymy wyraz, żeby dostać następny: przesunięcie przecinka o jedno miejsce w lewo to mnożenie przez $\frac{1}{10}$. $\left\lvert \frac{1}{10} \right\rvert < 1$, więc szereg jest zbieżny. Składnik $0{,}2$ nie pasuje do tego ciągu ($\frac{0{,}07}{0{,}2} \neq \frac{1}{10}$) – dlatego go oddzieliliśmy.'
      - eq: 'S = \frac{\frac{7}{100}}{1 - \frac{1}{10}}'
        op: 'Liczymy mianownik: $1 - \frac{1}{10} = \frac{9}{10}$'
      - eq: 'S = \frac{\frac{7}{100}}{\frac{9}{10}}'
        op: 'Dzielenie przez $\frac{9}{10}$ zamieniamy na mnożenie przez $\frac{10}{9}$'
        why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność – bo $\frac{9}{10} \cdot \frac{10}{9} = 1$.'
      - eq: 'S = \frac{7}{100} \cdot \frac{10}{9}'
        op: 'Skracamy $10$ ze $100$'
    final: 'S = \frac{7}{90}'
  - label: 'Cała liczba'
    task: '0{,}2(7) = 0{,}2 + S'
    steps:
      - eq: '0{,}2(7) = \frac{2}{10} + \frac{7}{90}'
        op: 'Rozszerzamy $\frac{2}{10}$ przez $9$'
        why: 'Ułamki dodajemy przy wspólnym mianowniku, a $90 = 10 \cdot 9$. Rozszerzenie, czyli pomnożenie licznika i mianownika przez $9$, nie zmienia wartości ułamka.'
      - eq: '0{,}2(7) = \frac{18}{90} + \frac{7}{90} = \frac{25}{90}'
        op: 'Skracamy przez $5$'
        why: 'Wynik ma być ułamkiem nieskracalnym: $25 = 5 \cdot 5$ i $90 = 5 \cdot 18$.'
    final: '0{,}2(7) = \frac{5}{18}'
result: 'Sprawdzenie dzieleniem pisemnym: $5 : 18$ daje $0{,}2$ i resztę $14$, potem $140 : 18 = 7$ znowu z resztą $14$ – siódemki powtarzają się bez końca, czyli wychodzi dokładnie $0{,}2(7)$.'
```

Drugi ważny typ zadań to **równania z nieskończonym szeregiem geometrycznym**, w których niewiadoma $x$ występuje w ilorazie $q$. Pamiętaj: warunek zbieżności $\lvert q(x) \rvert < 1$ pełni tu funkcję **dziedziny równania**, czyli zbioru tych wartości $x$, dla których nieskończona suma w ogóle istnieje. Jeśli wyliczony kandydat na rozwiązanie nie spełnia warunku $\lvert q(x) \rvert < 1$, musisz bezwzględnie odrzucić tego kandydata.

```recap
title: Zanim rozwiążesz równanie z szeregiem – przypomnij sobie dziedzinę i nierówności
prompt: Wybierz kartę, jeśli chcesz szybko odświeżyć zasady odrzucania rozwiązań spoza dziedziny.
tabs:
  - label: Dziedzina równania wymiernego
    text: 'Zanim pomnożysz równanie wymierne przez mianownik z niewiadomą, wyznaczasz dziedzinę (wykluczasz wartości zerujące mianownik), a na końcu sprawdzasz, czy wszystkie wyliczone pierwiastki należą do dziedziny.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Nierówności z wartością bezwzględną
    text: 'Nierówność $\lvert w(x) \rvert < a$ (dla $a > 0$) zamieniamy na koniunkcję dwóch nierówności: $-a < w(x) < a$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
    linkLabel: Wróć do nierówności z wartością bezwzględną
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W równaniu z szeregiem geometrycznym sama możliwość zastąpienia lewej strony ułamkiem $\frac{a_1}{1 - q}$ wymaga spełnienia warunku $\lvert q \rvert < 1$. Ten warunek automatycznie zapewnia też $1 - q \neq 0$, a po rozwiązaniu równania służy do odfiltrowania fałszywych pierwiastków.'
```

Prześledź poniższy przykład, w którym jedno z dwóch rozwiązań równania kwadratowego odpada dokładnie z powodu rozbieżności szeregu!

```derivation
title: 'Przykład 2: Równanie z nieskończonym szeregiem geometrycznym'
intro: 'Rozwiąż równanie $x + x^3 + x^5 + x^7 + \dots = \frac{2}{3}$, w którym lewa strona jest sumą nieskończonego szeregu geometrycznego.'
idea: 'Lewa strona to szereg geometryczny o $a_1 = x$ i ilorazie $q = \frac{x^3}{x} = x^2$ – każdy wyraz to poprzedni razy $x^2$. Ma on sumę tylko wtedy, gdy $\lvert q \rvert < 1$ – to dziedzina równania. W dziedzinie zastępujemy szereg wzorem $\frac{a_1}{1 - q}$, rozwiązujemy zwykłe równanie, a każdy wynik sprawdzamy z dziedziną.'
parts:
  - label: 'Dziedzina: warunek zbieżności'
    task: '\lvert q \rvert < 1, \quad q = x^2'
    steps:
      - text: 'Dla $x = 0$ lewa strona to $0 \neq \frac{2}{3}$, więc $x \neq 0$ i iloraz $\frac{x^3}{x}$ ma sens.'
        eq: '\lvert x^2 \rvert < 1'
        op: 'Opuszczamy wartość bezwzględną'
        why: 'Kwadrat liczby rzeczywistej nie jest ujemny, więc $\lvert x^2 \rvert = x^2$.'
      - eq: 'x^2 < 1'
        op: 'Odczytujemy, dla jakich $x$ kwadrat jest mniejszy od $1$'
        why: 'Kwadrat jest mniejszy od $1$, gdy sama liczba leży bliżej zera niż $1$, czyli $\lvert x \rvert < 1$. Na przykład $0{,}9^2 = 0{,}81 < 1$, ale $1{,}1^2 = 1{,}21 > 1$.'
    final: 'x \in (-1;\; 1)'
  - label: 'Równanie w dziedzinie'
    task: '\frac{a_1}{1 - q} = \frac{2}{3}'
    steps:
      - eq: '\frac{x}{1 - x^2} = \frac{2}{3}'
        op: 'Mnożymy obie strony przez $3(1 - x^2)$'
        why: 'Podstawiliśmy $a_1 = x$, $q = x^2$. W dziedzinie $x^2 < 1$, więc $1 - x^2 > 0$ – mnożymy przez liczbę różną od zera i dostajemy równanie równoważne, bez ułamków.'
      - eq: '3x = 2(1 - x^2)'
        op: 'Wymnażamy nawias'
      - eq: '3x = 2 - 2x^2'
        op: 'Dodajemy $2x^2$ i odejmujemy $2$ po obu stronach'
        why: 'Przenosimy wszystko na lewą stronę, żeby dostać postać $ax^2 + bx + c = 0$, z której liczy się wyróżnik.'
      - eq: '2x^2 + 3x - 2 = 0'
        op: 'Liczymy wyróżnik dla $a = 2$, $b = 3$, $c = -2$'
      - eq: '\Delta = 3^2 - 4 \cdot 2 \cdot (-2) = 9 + 16 = 25, \quad \sqrt{\Delta} = 5'
        op: 'Wstawiamy do wzoru $x = \frac{-b \pm \sqrt{\Delta}}{2a}$: $x_1 = \frac{-3 - 5}{4}$, $x_2 = \frac{-3 + 5}{4}$'
        why: '$\Delta > 0$, więc pierwiastki są dwa; mianownik to $2a = 4$.'
    final: 'x_1 = -2 \qquad \text{lub} \qquad x_2 = \frac{1}{2}'
  - label: 'Przypadek $x_1 = -2$'
    task: 'q = (-2)^2'
    steps:
      - eq: 'q = (-2)^2 = 4'
        op: 'Sprawdzamy warunek zbieżności'
        why: 'Iloraz $4 > 1$: każdy wyraz jest cztery razy większy od poprzedniego ($-2 - 8 - 32 - \dots$), więc sumy częściowe uciekają w nieskończoność. Szereg nie ma sumy – liczba $-2$ spełnia równanie kwadratowe, ale nie wyjściowe.'
    final: '-2 \notin (-1;\; 1), \quad \text{odrzucamy}'
  - label: 'Przypadek $x_2 = \frac{1}{2}$'
    task: 'q = \left(\frac{1}{2}\right)^2'
    steps:
      - eq: 'q = \left(\frac{1}{2}\right)^2 = \frac{1}{4}'
        op: 'Sprawdzamy sumę szeregu wprost'
        why: '$\frac{1}{4} < 1$, więc $\frac{1}{2}$ leży w dziedzinie. Dla pewności liczymy sumę: $a_1 = \frac{1}{2}$, a $1 - q = \frac{3}{4}$.'
      - eq: 'S = \frac{\frac{1}{2}}{\frac{3}{4}} = \frac{1}{2} \cdot \frac{4}{3} = \frac{2}{3}'
    final: 'x = \frac{1}{2}'
result: 'Jedynym rozwiązaniem równania jest $x = \frac{1}{2}$. Drugi pierwiastek równania kwadratowego odpadł, bo dla niego szereg jest rozbieżny i nie ma sumy.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Szereg naprzemienny od indeksu zero
prompt: 'Zbadaj zbieżność szeregu geometrycznego $\sum_{n=0}^{\infty} 6 \cdot \left(-\frac{1}{2}\right)^n$, a jeśli jest zbieżny, oblicz jego sumę.'
hint: 'Wypisz jawnie składniki dla $n = 0$, $n = 1$ oraz $n = 2$, aby poprawnie odczytać pierwszy wyraz $a_1$ i iloraz $q$. Uważaj na znak minus w mianowniku $1 - q$!'
idea: 'Wypisujemy pierwsze wyrazy, żeby nie pomylić się co do $a_1$: przy starcie od $n = 0$ pierwszy wyraz to $6 \cdot \left(-\frac{1}{2}\right)^0$. Iloraz to liczba, przez którą mnożymy każdy wyraz, żeby dostać następny. Gdy $\lvert q \rvert < 1$, szereg ma sumę $S = \frac{a_1}{1 - q}$.'
steps:
  - eq: '6 - 3 + \frac{3}{2} - \frac{3}{4} + \dots'
    op: 'Odczytujemy $a_1 = 6$ oraz $q = \frac{-3}{6} = -\frac{1}{2}$'
    why: 'Dla $n = 0$ potęga $\left(-\frac{1}{2}\right)^0 = 1$ (każda liczba różna od zera w potędze zerowej daje $1$), więc $a_1 = 6$. Ujemny iloraz sprawia, że znaki wyrazów się przeplatają.'
  - eq: '\left\lvert -\frac{1}{2} \right\rvert = \frac{1}{2} < 1'
    op: 'Podstawiamy do wzoru $S = \frac{a_1}{1 - q}$'
    why: 'Warunek zbieżności jest spełniony, więc szereg ma skończoną sumę i wzór wolno stosować.'
  - eq: 'S = \frac{6}{1 - \left(-\frac{1}{2}\right)}'
    op: 'Odejmowanie liczby ujemnej to dodawanie: $1 + \frac{1}{2} = \frac{3}{2}$'
    why: 'Minus przed nawiasem zmienia znak liczby w nawiasie. To najczęstsze miejsce błędu przy szeregach naprzemiennych.'
  - eq: 'S = \frac{6}{\frac{3}{2}}'
    op: 'Dzielenie przez $\frac{3}{2}$ zamieniamy na mnożenie przez $\frac{2}{3}$'
    why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność.'
  - eq: 'S = 6 \cdot \frac{2}{3}'
    op: 'Skracamy $6$ z $3$'
final: 'S = 4'
result: 'Szereg jest zbieżny ($\lvert q \rvert = \frac{1}{2} < 1$), a jego suma wynosi $4$. Sumy częściowe skaczą wokół tej liczby: $6$, $3$, $4{,}5$, $3{,}75$, … – coraz bliżej $4$.'
```

```reveal
title: Zadanie 2 – Nieskończony ciąg wpisanych kwadratów
prompt: 'Dany jest kwadrat $K_1$ o boku długości $8\text{ cm}$. Środki boków kwadratu $K_1$ są wierzchołkami kwadratu $K_2$, środki boków kwadratu $K_2$ są wierzchołkami kwadratu $K_3$ i tak dalej w nieskończoność. Oblicz sumę pól wszystkich kwadratów $K_1, K_2, K_3, \dots$ oraz sumę ich obwodów.'
hint: 'Wyznacz bok $a_2$ kwadratu $K_2$ z twierdzenia Pitagorasa dla narożnego trójkąta prostokątnego o przyprostokątnych długości połowy boku $a_1$. Następnie sprawdź osobno iloraz ciągu pól oraz iloraz ciągu obwodów.'
idea: 'Każdy kolejny kwadrat powstaje z poprzedniego tak samo – jest jego pomniejszoną kopią w tej samej skali $k = \frac{a_2}{a_1}$. Obwody, jak wszystkie długości, mnożą się przez $k$, a pola – przez $k^2$. Pola i obwody tworzą więc ciągi geometryczne; jeśli ich ilorazy są mniejsze od $1$, sumy liczymy ze wzoru $S = \frac{a_1}{1 - q}$.'
parts:
  - label: 'Bok kwadratu $K_2$'
    task: 'a_2^2 = 4^2 + 4^2'
    steps:
      - text: 'Środki boków kwadratu $K_1$ ($a_1 = 8\text{ cm}$) odcinają w każdym narożniku trójkąt prostokątny równoramienny o przyprostokątnych $4\text{ cm}$ i kątach ostrych po $45^\circ$. Kąty $K_2$ mają więc po $180^\circ - 45^\circ - 45^\circ = 90^\circ$, a jego boki są równe – to kwadrat. Jego bok to przeciwprostokątna narożnego trójkąta:'
        eq: 'a_2 = \sqrt{4^2 + 4^2} = \sqrt{32}'
        op: 'Wyłączamy $\sqrt{16} = 4$ przed pierwiastek'
        why: '$32 = 16 \cdot 2$, a pierwiastek z iloczynu to iloczyn pierwiastków.'
    final: 'a_2 = 4\sqrt{2}\text{ cm}'
  - label: 'Suma pól'
    task: 'S_P = \frac{P_1}{1 - q_P}'
    steps:
      - eq: 'P_1 = 8^2 = 64\text{ cm}^2, \qquad P_2 = \left(4\sqrt{2}\right)^2 = 32\text{ cm}^2'
        op: 'Iloraz: $q_P = \frac{32}{64} = \frac{1}{2}$'
        why: 'Pole kwadratu to bok razy bok, a $\left(4\sqrt{2}\right)^2 = 16 \cdot 2 = 32$. Każdy kwadrat ma połowę pola poprzedniego, a $\frac{1}{2} < 1$ – szereg pól jest zbieżny.'
      - eq: 'S_P = \frac{64}{1 - \frac{1}{2}} = \frac{64}{\frac{1}{2}}'
        op: 'Dzielenie przez $\frac{1}{2}$ to mnożenie przez $2$'
    final: 'S_P = 128\text{ cm}^2'
  - label: 'Suma obwodów'
    task: 'S_L = \frac{L_1}{1 - q_L}'
    steps:
      - eq: 'L_1 = 4 \cdot 8 = 32\text{ cm}, \qquad L_2 = 4 \cdot 4\sqrt{2} = 16\sqrt{2}\text{ cm}'
        op: 'Iloraz: $q_L = \frac{16\sqrt{2}}{32} = \frac{\sqrt{2}}{2}$'
        why: 'Obwód to cztery boki, więc zmienia się w tej samej skali co bok: $q_L = \frac{a_2}{a_1}$. Ponieważ $\sqrt{2} < 2$, mamy $0 < \frac{\sqrt{2}}{2} < 1$ – szereg obwodów też jest zbieżny.'
      - eq: 'S_L = \frac{32}{1 - \frac{\sqrt{2}}{2}}'
        op: 'Zapisujemy mianownik jako jeden ułamek: $1 = \frac{2}{2}$'
      - eq: 'S_L = \frac{32}{\frac{2 - \sqrt{2}}{2}}'
        op: 'Mnożymy przez odwrotność $\frac{2}{2 - \sqrt{2}}$'
        why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność: $32 \cdot \frac{2}{2 - \sqrt{2}}$.'
      - eq: 'S_L = \frac{64}{2 - \sqrt{2}}'
        op: 'Mnożymy licznik i mianownik przez $2 + \sqrt{2}$'
        why: 'To mnożenie przez $1$, więc wartość się nie zmienia. Wybieramy $2 + \sqrt{2}$, bo w mianowniku powstanie różnica kwadratów $(A - B)(A + B) = A^2 - B^2$, a w niej pierwiastek podniesiony do kwadratu przestaje być pierwiastkiem.'
      - eq: 'S_L = \frac{64}{2 - \sqrt{2}} \cdot \frac{2 + \sqrt{2}}{2 + \sqrt{2}}'
        op: 'W mianowniku: $(2 - \sqrt{2})(2 + \sqrt{2}) = 4 - 2 = 2$'
      - eq: 'S_L = \frac{64(2 + \sqrt{2})}{2}'
        op: 'Skracamy $64$ przez $2$'
      - eq: 'S_L = 32(2 + \sqrt{2})\text{ cm}'
        op: 'Wymnażamy nawias'
        why: 'Rozdzielność mnożenia: $32 \cdot 2 + 32 \cdot \sqrt{2}$. Rozwinięta postać łatwiej daje się oszacować.'
    final: 'S_L = (64 + 32\sqrt{2})\text{ cm}'
result: 'Pola sumują się do $128\text{ cm}^2$ – dokładnie dwa razy więcej niż pole pierwszego kwadratu, bo każdy kolejny ma połowę pola poprzedniego.'
```

```reveal
title: Zadanie 3 – Szereg z parametrem
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których szereg geometryczny $\sum_{n=1}^{\infty} 4 \cdot \left(\frac{2m - 1}{3}\right)^{n-1}$ jest zbieżny, a następnie wyznacz taką wartość parametru $m$, dla której suma tego szeregu wynosi $6$.'
hint: 'Odczytaj pierwszy wyraz $a_1 = 4$ oraz iloraz $q = \frac{2m - 1}{3}$. Zapisz podwójną nierówność $-1 < q < 1$, a po rozwiązaniu równania na sumę sprawdź, czy otrzymane $m$ mieści się w wyznaczonym przedziale.'
idea: 'Szereg zaczyna się od $a_1 = 4$ (dla $n = 1$ wykładnik $n - 1 = 0$), a każdy kolejny wyraz to poprzedni razy $q = \frac{2m - 1}{3}$. Szereg ma sumę tylko dla $\lvert q \rvert < 1$ – to warunek na $m$. Równanie na sumę rozwiązujemy tylko w tym przedziale i wynik z nim porównujemy.'
parts:
  - label: 'Warunek zbieżności'
    task: '\left\lvert \frac{2m - 1}{3} \right\rvert < 1'
    steps:
      - eq: '\left\lvert \frac{2m - 1}{3} \right\rvert < 1'
        op: 'Zamieniamy na podwójną nierówność'
        why: 'Wartość bezwzględna to odległość od zera na osi liczbowej. Odległość mniejsza niż $1$ oznacza, że liczba leży między $-1$ a $1$.'
      - eq: '-1 < \frac{2m - 1}{3} < 1'
        op: 'Mnożymy wszystkie trzy części przez $3$'
        why: 'Mnożenie przez liczbę dodatnią nie zmienia kierunku nierówności – zmieniłoby go dopiero mnożenie przez liczbę ujemną.'
      - eq: '-3 < 2m - 1 < 3'
        op: 'Dodajemy $1$ do wszystkich części'
      - eq: '-2 < 2m < 4'
        op: 'Dzielimy wszystkie części przez $2$'
        why: 'Dzielimy przez liczbę dodatnią, więc znaki nierówności zostają.'
    final: '-1 < m < 2'
  - label: 'Suma równa $6$'
    task: '\frac{a_1}{1 - q} = 6'
    steps:
      - eq: '\frac{4}{1 - \frac{2m - 1}{3}} = 6'
        op: 'Mianownik zapisujemy jako jeden ułamek: $1 = \frac{3}{3}$'
        why: 'Dla $m \in (-1;\; 2)$ szereg jest zbieżny, więc wolno użyć wzoru na sumę. Odejmujemy cały licznik $2m - 1$, więc zmieniają się znaki obu jego składników: $3 - (2m - 1) = 3 - 2m + 1 = 4 - 2m$.'
      - eq: '\frac{4}{\frac{4 - 2m}{3}} = 6'
        op: 'Dzielenie przez ułamek zamieniamy na mnożenie przez odwrotność'
        why: '$4 \cdot \frac{3}{4 - 2m} = \frac{12}{4 - 2m}$.'
      - eq: '\frac{12}{4 - 2m} = 6'
        op: 'Mnożymy obie strony przez $4 - 2m$'
        why: 'Dla $m < 2$ mamy $2m < 4$, więc $4 - 2m > 0$ – mnożymy przez liczbę różną od zera, a to zachowuje równoważność.'
      - eq: '12 = 6(4 - 2m)'
        op: 'Dzielimy obie strony przez $6$'
      - eq: '2 = 4 - 2m'
        op: 'Dodajemy $2m$ do obu stron'
      - eq: '2 + 2m = 4'
        op: 'Odejmujemy $2$ od obu stron'
      - eq: '2m = 2'
        op: 'Dzielimy obie strony przez $2$'
    final: 'm = 1'
result: 'Liczba $m = 1$ należy do przedziału zbieżności $(-1;\; 2)$, więc ją przyjmujemy. Sprawdzenie: dla $m = 1$ iloraz $q = \frac{1}{3}$, a $\frac{4}{1 - \frac{1}{3}} = \frac{4}{\frac{2}{3}} = 6$.'
```

## Sprawdź się

```quiz
title: Szereg geometryczny i znak sumy Σ – sprawdzian zrozumienia
questions:
  - question: 'Który z poniższych szeregów geometrycznych jest zbieżny?'
    options:
      - text: '$2 + 2 + 2 + 2 + \dots$'
        feedback: 'W tym szeregu iloraz wynosi $q = 1$, więc kolejne sumy częściowe $S_n = 2n$ dążą do $+\infty$.'
      - text: '$8 - 6 + \frac{9}{2} - \frac{27}{8} + \dots$'
        correct: true
      - text: '$1 - 1 + 1 - 1 + \dots$'
        feedback: 'W tym szeregu iloraz wynosi $q = -1$, a sumy częściowe skaczą między $1$ i $0$, nie mając granicy.'
      - text: '$3 + 4 + \frac{16}{3} + \frac{64}{9} + \dots$'
        feedback: 'Iloraz tego szeregu wynosi $q = \frac{4}{3} > 1$, więc wyrazy rosną bez ograniczeń.'
    explanation: |
      Sprawdzamy iloraz $q = \frac{a_2}{a_1}$ w drugim szeregu:

      $$
      q = \frac{-6}{8}
      $$

      Po skróceniu przez $2$ dostajemy $q = -\frac{3}{4}$. Jego wartość bezwzględna spełnia warunek zbieżności:

      $$
      \left\lvert -\frac{3}{4} \right\rvert < 1
      $$

      Szereg ten jest więc zbieżny (jego suma wynosi $\frac{32}{7}$). W pozostałych trzech szeregach zachodzi $\lvert q \rvert \ge 1$.
  - question: 'Ile wynosi suma szeregu geometrycznego $\sum_{n=1}^{\infty} 9 \cdot \left(-\frac{1}{3}\right)^{n-1}$?'
    options:
      - text: '$\frac{27}{2}$'
        feedback: 'Uwaga na znak w mianowniku wzoru $S = \frac{a_1}{1 - q}$: odjęcie liczby $-\frac{1}{3}$ daje $1 + \frac{1}{3}$, a nie $1 - \frac{1}{3}$.'
      - text: '$-3$'
        feedback: 'Liczba $-3$ to dopiero drugi wyraz szeregu ($a_2 = 9 \cdot \left(-\frac{1}{3}\right)$), a nie suma wszystkich jego wyrazów.'
      - text: '$6$'
        feedback: 'Liczba $6$ jest sumą dopiero dwóch pierwszych wyrazów ($9 - 3$), a w szeregu jest jeszcze nieskończenie wiele kolejnych składników.'
      - text: '$\frac{27}{4}$'
        correct: true
    explanation: |
      Wypisujemy pierwsze dwa wyrazy: dla $n = 1$ mamy $a_1 = 9$, a dla $n = 2$ mamy $a_2 = -3$. Iloraz wynosi $q = -\frac{1}{3}$, co spełnia warunek zbieżności $\lvert q \rvert < 1$. Podstawiamy do wzoru na sumę szeregu:

      $$
      S = \frac{9}{1 - \left(-\frac{1}{3}\right)}
      $$

      $$
      S = \frac{9}{\frac{4}{3}}
      $$

      $$
      S = 9 \cdot \frac{3}{4}
      $$

      $$
      S = \frac{27}{4}
      $$
  - question: 'Dla jakich wartości liczby rzeczywistej $x$ szereg geometryczny $1 + (2x - 3) + (2x - 3)^2 + \dots$ jest zbieżny?'
    options:
      - text: '$x \in (1;\; 2)$'
        correct: true
      - text: '$x \in \langle 1;\; 2 \rangle$'
        feedback: 'Na krańcach przedziału (dla $x = 1$ oraz $x = 2$) iloraz wynosi odpowiednio $-1$ i $1$, a dla $\lvert q \rvert = 1$ szereg jest rozbieżny.'
      - text: '$x \in (-1;\; 1)$'
        feedback: 'Przedział $(-1;\; 1)$ dotyczy całego ilorazu $q = 2x - 3$, a nie samej niewiadomej $x$!'
      - text: '$x \in (1;\; +\infty)$'
        feedback: 'Gdy $x \ge 2$, iloraz $2x - 3$ jest co najmniej równy $1$, więc szereg jest rozbieżny.'
    explanation: |
      Pierwszy wyraz wynosi $a_1 = 1 \neq 0$, a iloraz wynosi $q = 2x - 3$. Warunek zbieżności $\lvert q \rvert < 1$ zapisujemy jako podwójną nierówność:

      $$
      -1 < 2x - 3 < 1
      $$

      Dodajemy $3$ do wszystkich stron, a następnie dzielimy przez $2$:

      $$
      2 < 2x < 4
      $$

      $$
      1 < x < 2
      $$

      Szereg jest zbieżny dokładnie dla $x \in (1;\; 2)$.
  - question: 'Który ułamek zwykły jest równy ułamkowi dziesiętnemu okresowemu $0{,}(45)$?'
    options:
      - text: '$\frac{9}{20}$'
        feedback: 'Ułamek $\frac{9}{20}$ to skończony ułamek $0{,}45$, bez powtarzającego się okresu $(45)$.'
      - text: '$\frac{45}{90}$'
        feedback: 'Dwucyfrowy okres przesuwa przecinek o dwa miejsca, więc iloraz szeregu wynosi $\frac{1}{100}$, a mianownik to $1 - \frac{1}{100} = \frac{99}{100}$, nie $\frac{90}{100}$.'
      - text: '$\frac{5}{11}$'
        correct: true
      - text: '$\frac{5}{9}$'
        feedback: 'Ułamek $\frac{5}{9}$ to $0{,}(5)$, a nie $0{,}(45)$.'
    explanation: |
      Rozpisujemy ułamek $0{,}(45)$ jako nieskończony szereg geometryczny:

      $$
      0{,}(45) = 0{,}45 + 0{,}0045 + 0{,}000045 + \dots
      $$

      Pierwszy wyraz wynosi $a_1 = \frac{45}{100}$, a iloraz wynosi $q = \frac{1}{100}$ (spełnia warunek $\lvert q \rvert < 1$). Obliczamy sumę szeregu:

      $$
      S = \frac{\frac{45}{100}}{1 - \frac{1}{100}}
      $$

      $$
      S = \frac{\frac{45}{100}}{\frac{99}{100}}
      $$

      Mnożymy licznik i mianownik przez $100$ (zastępujemy dzielenie ułamków mnożeniem przez odwrotność):

      $$
      S = \frac{45}{99}
      $$

      Po skróceniu ułamka przez $9$ otrzymujemy:

      $$
      S = \frac{5}{11}
      $$
```

## Podsumowanie

- **Znak sumy $\Sigma$** pozwala zwięźle zapisać zarówno sumy skończone ($\sum_{k=1}^{n} a_k$), jak i nieskończone szeregi ($\sum_{n=1}^{\infty} a_1 q^{n-1}$); aby uniknąć pomyłki przy nietypowym indeksie startowym, zawsze wypisuj dwa początkowe składniki.
- **Suma szeregu geometrycznego** jest zdefiniowana jako granica ciągu jego sum częściowych $S = \lim_{n \to \infty} S_n$, a nie jako zwykłe dodawanie skończonej liczby liczb.
- **Warunek zbieżności:** szereg geometryczny o pierwszym wyrazie $a_1 \neq 0$ jest zbieżny dokładnie wtedy, gdy $\lvert q \rvert < 1$ (czyli $q \in (-1;\; 1)$); dla $\lvert q \rvert \ge 1$ szereg jest rozbieżny i wzór na sumę nie obowiązuje.
- **Wzór na sumę szeregu zbieżnego** ma postać $S = \frac{a_1}{1 - q}$ i pozwala błyskawicznie zamieniać ułamki dziesiętne okresowe na ułamki zwykłe oraz obliczać sumy pól i obwodów nieskończonych rodzin figur podobnych.
- W **równaniach i zadaniach z parametrem** warunek $\lvert q \rvert < 1$ wyznacza dziedzinę równania – każdego wyznaczonego kandydata na rozwiązanie należy skonfrontować z tą dziedziną i odrzucić wartości prowadzące do szeregu rozbieżnego.
