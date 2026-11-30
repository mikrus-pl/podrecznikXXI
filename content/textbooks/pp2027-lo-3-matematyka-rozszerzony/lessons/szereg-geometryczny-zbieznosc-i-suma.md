---
title: "Szereg geometryczny i znak sumy Σ: kiedy nieskończona suma daje skończoną liczbę?"
requirements: ["III.2"]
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

Wyobraź sobie prostą bieżnię o długości dokładnie $1\text{ m}$ oraz biegacza, który w pierwszym kroku pokonuje połowę trasy ($\frac{1}{2}\text{ m}$). W drugim kroku biegacz pokonuje połowę **pozostałego** odcinka, czyli $\frac{1}{4}\text{ m}$. W trzecim kroku pokonuje połowę tego, co jeszcze zostało, czyli $\frac{1}{8}\text{ m}$, w czwartym kroku $\frac{1}{16}\text{ m}$ i tak bez końca. Czy biegacz przekroczy kiedyś linię mety na pierwszym metrze?

Zanim zaczniesz liczyć, zobacz kroki biegacza jako kawałki kwadratu o polu $1$.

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

Po $n$ krokach przebyta droga wynosi $S_n = 1 - \frac{1}{2^n}\text{ m}$, a brakujący fragment trasy ma długość $\frac{1}{2^n}\text{ m}$. Każdy kolejny krok zmniejsza ten brakujący odcinek o połowę. Gdy liczba kroków $n$ rośnie do nieskończoności, brakujący odcinek $\frac{1}{2^n}$ dąży do zera, a przebyta droga $S_n$ zbliża się dowolnie blisko do liczby $1$ – nigdy jej nie przekraczając.

Zauważ, jak zasadniczo różni się ta sytuacja od dodawania $1 + 2 + 4 + 8 + \dots$, gdzie kolejne sumy ($1, 3, 7, 15, \dots$) rosną nieograniczenie. Znany z poziomu podstawowego wzór na sumę $n$ początkowych wyrazów ciągu geometrycznego działa wyłącznie dla ustalonej, **skończonej** liczby składników. W fizyce (np. droga piłki odbijającej się wielokrotnie od podłogi), finansach, geometrii fraktalnej i przy ułamkach dziesiętnych okresowych (takich jak $0{,}(3) = 0{,}3 + 0{,}03 + 0{,}003 + \dots$) spotykamy jednak sumy o **nieskończenie wielu** składnikach. Aby nadać takim sumom ścisły sens liczbowy, łączymy wzór na sumę ciągu geometrycznego z pojęciem granicy ciągu.

```recap
title: Zanim zaczniesz – przypomnij sobie trzy fundamenty z poziomu podstawowego
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć wzory na ciąg geometryczny, własności potęg lub wartość bezwzględną.
tabs:
  - label: Ciąg geometryczny i suma skończona
    text: 'W ciągu geometrycznym $(a_n)$ każdy kolejny wyraz powstaje przez pomnożenie poprzedniego przez stały iloraz $q$: wzór ogólny to $a_n = a_1 \cdot q^{n-1}$. Dla $q \neq 1$ suma pierwszych $n$ wyrazów wynosi $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$, natomiast dla $q = 1$ suma wynosi $S_n = n \cdot a_1$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/ciag-geometryczny
    linkLabel: Wróć do ciągu geometrycznego
  - label: Potęgi liczb ułamkowych i ujemnych
    text: 'Podnosząc ułamek właściwy do coraz większej potęgi naturalnej, otrzymujemy coraz mniejsze liczby (na przykład $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$, a $\left(\frac{1}{2}\right)^{10} = \frac{1}{1024}$). Potęga liczby ujemnej zmienia znak co wykładnik: parzysty wykładnik daje wynik dodatni, a nieparzysty ujemny.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Wartość bezwzględna jako odległość
    text: 'Nierówność $\lvert q \rvert < 1$ oznacza, że odległość liczby $q$ od zera na osi liczbowej jest mniejsza od $1$. Równoważnie zapisujemy ten warunek jako podwójną nierówność $-1 < q < 1$, czyli $q \in (-1;\; 1)$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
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

Pod symbolem $\sum$ wpisujemy **indeks startowy** ($k = 1$), nad symbolem **indeks końcowy** ($4$), a po prawej stronie **wzór ogólny składnika** zależny od zmiennej $k$. Litera użyta jako indeks sumowania jest wyłącznie licznikiem – zapisy $\sum_{k=1}^{4} 2 \cdot 3^{k-1}$ oraz $\sum_{n=1}^{4} 2 \cdot 3^{n-1}$ oznaczają dokładnie tę samą liczbę $80$. Możesz też zacząć numerację od zera: ta sama suma zapisana od $k = 0$ ma postać $\sum_{k=0}^{3} 2 \cdot 3^{k}$, ponieważ dla $k = 0, 1, 2, 3$ wyrażenie $2 \cdot 3^k$ daje kolejno $2, 6, 18, 54$.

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

  Mówimy, że szereg geometryczny jest **zbieżny**, jeśli ciąg jego sum częściowych $(S_n)$ ma skończoną granicę właściwą $S = \lim_{n \to \infty} S_n$. Liczbę $S$ nazywamy wówczas **sumą szeregu geometrycznego**. Jeśli granica ciągu $(S_n)$ nie istnieje albo jest nieskończona, szereg nazywamy **rozbieżnym**.
```

```callout
kind: wskazowka
title: Niezawodny sposób na odczytanie pierwszego wyrazu i ilorazu z zapisu sigma
text: |
  W zadaniach indeks sumowania nie zawsze startuje od $n = 1$ (często zaczyna się od $n = 0$ albo $n = 2$). Aby uniknąć pomyłki, **zawsze wypisz jawnie pierwsze dwa lub trzy składniki szeregu**, podstawiając kolejne wartości indeksu startowego. Pierwszy wypisany składnik to szukany wyraz początkowy $a_1$, a iloraz drugiego składnika przez pierwszy (jeśli pierwszy wyraz jest różny od zera) to szukany iloraz $q$.
```

## Kiedy szereg geometryczny jest zbieżny? Wyprowadzenie wzoru na sumę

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

Sprawdźmy najpierw na konkretnych liczbach, jak zachowuje się ciąg sum częściowych $(S_n)$ szeregu o pierwszym wyrazie $a_1 = 1$ dla różnych wartości ilorazu $q$:

- **Przypadek 1 ($q = \frac{1}{2}$):** składniki to $1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$. Wyrazy maleją bardzo szybko, a potęga $\left(\frac{1}{2}\right)^n$ dąży do $0$, więc sumy częściowe dążą do skończonej liczby $2$.
- **Przypadek 2 ($q = -\frac{1}{3}$):** składniki to $1, -\frac{1}{3}, \frac{1}{9}, -\frac{1}{27}, \dots$. Znaki zmieniają się naprzemiennie, ale odległość potęgi $\left(-\frac{1}{3}\right)^n$ od zera wynosi $\frac{1}{3^n}$ i dąży do $0$. Dlatego ciąg sum częściowych zbliża się z obu stron do jednej konkretnej liczby $\frac{3}{4}$.
- **Przypadek 3 ($q = 1$):** składniki to $1, 1, 1, 1, \dots$. Suma częściowa wynosi $S_n = n$, co dąży do $+\infty$ – szereg jest rozbieżny.
- **Przypadek 4 ($q = -1$):** składniki to $1, -1, 1, -1, \dots$. Kolejne sumy częściowe to $S_1 = 1$, $S_2 = 0$, $S_3 = 1$, $S_4 = 0$ i tak bez końca. Ciąg sum częściowych skacze między liczbami $1$ i $0$, więc **nie ma granicy** – szereg jest rozbieżny.
- **Przypadek 5 ($q = 2$ lub $q = -2$):** kolejne wyrazy mają coraz większe wartości bezwzględne ($1, 2, 4, 8, \dots$ albo $1, -2, 4, -8, \dots$), więc ciąg sum częściowych nie dąży do żadnej skończonej liczby – szereg jest rozbieżny.

Te pięć prób ujawnia pełną zasadę: dla $a_1 \neq 0$ zbieżność szeregu rozstrzyga się przez zachowanie ciągu $(q^n)$ we wzorze na sumę częściową. Gdy $\lvert q \rvert < 1$, ciąg $(q^n)$ dąży do zera, co gwarantuje skończoną granicę sum częściowych. Natomiast dla $\lvert q \rvert \ge 1$ (i $a_1 \neq 0$) szereg jest zawsze rozbieżny: przy $q = 1$ sumy $S_n = n \cdot a_1$ dążą do $+\infty$ lub $-\infty$, a przy $q > 1$ lub $q \le -1$ ciąg $(q^n)$ nie ma granicy skończonej, więc $(S_n)$ także nie zbiega do żadnej liczby. Przeprowadźmy teraz formalne wyprowadzenie wzoru na sumę szeregu geometrycznego.

```derivation
title: Wyprowadzenie wzoru na sumę zbieżnego szeregu geometrycznego
intro: 'Rozważamy szereg geometryczny o niezerowym pierwszym wyrazie $a_1 \neq 0$ i ilorazie $q$ spełniającym warunek zbieżności $\lvert q \rvert < 1$ (w szczególności $q \neq 1$). Wyznaczymy granicę ciągu sum częściowych $(S_n)$.'
steps:
  - label: Krok 1 – Wzór na n-tą sumę częściową
    text: 'Ponieważ iloraz $q$ spełnia warunek $\lvert q \rvert < 1$, zachodzi $q \neq 1$, więc możemy zapisać wzór na sumę pierwszych $n$ wyrazów ciągu geometrycznego.'
    eq: 'S_n = a_1 \cdot \frac{1 - q^n}{1 - q}'
    op: 'Przechodzimy z obu stron równości do granicy przy $n \to \infty$'
    why: 'Z definicji suma szeregu geometrycznego $S$ jest granicą właściwą ciągu sum częściowych $(S_n)$, gdy $n$ dąży do nieskończoności.'
  - label: Krok 2 – Przejście do granicy
    eq: 'S = \lim_{n \to \infty} \left( a_1 \cdot \frac{1 - q^n}{1 - q} \right)'
    op: 'Wyłączamy przed znak granicy stały czynnik $\frac{a_1}{1 - q}$, który nie zależy od numeru $n$'
    why: 'Liczby $a_1$ oraz $1 - q$ są stałe (nie zależą od $n$), a mianownik $1 - q$ jest różny od zera, więc twierdzenie o granicy iloczynu stałej i ciągu pozwala wyłączyć ten ułamek przed granicę.'
  - label: Krok 3 – Wyodrębnienie granicy potęgi
    eq: 'S = \frac{a_1}{1 - q} \cdot \lim_{n \to \infty} (1 - q^n)'
    op: 'Stosujemy twierdzenie o granicy różnicy ciągów zbieżnych oraz fakt, że $\lim_{n \to \infty} q^n = 0$ dla $\lvert q \rvert < 1$'
    why: 'Gdy wartość bezwzględna ilorazu $q$ jest mniejsza od $1$, kolejne potęgi $q^n$ zbliżają się dowolnie blisko do zera, więc granica różnicy $1 - q^n$ wynosi $1 - 0$.'
  - label: Krok 4 – Podstawienie granicy
    eq: 'S = \frac{a_1}{1 - q} \cdot (1 - 0)'
    op: 'Upraszczamy iloczyn przez $1$'
    why: 'Otrzymujemy ostateczny, zwarty wzór zależny wyłącznie od pierwszego wyrazu $a_1$ oraz ilorazu $q$.'
  - label: Krok 5 – Wzór na sumę szeregu geometrycznego
    eq: 'S = \frac{a_1}{1 - q}'
result: 'Dla każdego szeregu geometrycznego spełniającego warunek $\lvert q \rvert < 1$ ciąg sum częściowych jest zbieżny, a suma szeregu wynosi $S = \frac{a_1}{1 - q}$.'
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

Wzór na sumę zbieżnego szeregu geometrycznego otwiera drzwi do rozwiązywania dwóch klasycznych typów problemów, które bez pojęcia granicy sprawiały kłopoty: dokładnej zamiany ułamków dziesiętnych okresowych na ułamki zwykłe oraz rozwiązywania równań, w których niewiadoma występuje wewnątrz nieskończonej sumy.

Zobacz najpierw, jak zapisać ułamek okresowy $0{,}2(7)$ jako ułamek zwykły bez zgadywania regułek pamięciowych.

```derivation
title: 'Przykład 1: Zamiana ułamka okresowego na ułamek zwykły za pomocą szeregu'
intro: 'Zapisz ułamek dziesiętny okresowy $0{,}2(7)$ w postaci nieskracalnego ułamka zwykłego.'
steps:
  - label: Krok 1 – Rozpisanie ułamka na część nieokresową i nieskończoną sumę
    text: 'Zapis $0{,}2(7)$ oznacza liczbę $0{,}27777\dots$. Oddzielamy pierwszą cyfrę po przecinku ($0{,}2$) od powtarzających się siódemek.'
    eq: '0{,}2(7) = 0{,}2 + 0{,}07 + 0{,}007 + 0{,}0007 + \dots'
    op: 'Wyznaczamy pierwszy wyraz $a_1$ i iloraz $q$ nieskończonego szeregu zaczynającego się od $0{,}07$'
    why: 'Część $0{,}2$ nie należy do ciągu geometrycznego (iloraz $\frac{0{,}07}{0{,}2}$ różni się od ilorazu $\frac{0{,}007}{0{,}07}$), dlatego szereg geometryczny tworzą dopiero składniki od $0{,}07$ wzwyż.'
  - label: Krok 2 – Identyfikacja parametrów szeregu i kontrola zbieżności
    text: 'Dla szeregu $0{,}07 + 0{,}007 + 0{,}0007 + \dots$ pierwszy wyraz wynosi $a_1 = \frac{7}{100}$ (ponieważ $0{,}07$ to siedem setnych), a iloraz dwóch kolejnych wyrazów $\frac{0{,}007}{0{,}07}$ jest równy $q = \frac{1}{10}$. Ponieważ $\left\lvert \frac{1}{10} \right\rvert < 1$, szereg jest zbieżny.'
    eq: 'S = \frac{\frac{7}{100}}{1 - \frac{1}{10}}'
    op: 'Obliczamy różnicę w mianowniku ($1 - \frac{1}{10} = \frac{9}{10}$)'
    why: 'Zapisanie mianownika jako jednego ułamka przygotowuje wyrażenie do zamiany dzielenia na mnożenie przez odwrotność.'
  - eq: 'S = \frac{\frac{7}{100}}{\frac{9}{10}}'
    op: 'Dzielenie przez ułamek $\frac{9}{10}$ zastępujemy mnożeniem przez jego odwrotność $\frac{10}{9}$'
    why: 'Ułamek piętrowy zamieniamy na zwykły iloczyn ułamków.'
  - label: Krok 3 – Wyznaczenie sumy części okresowej
    eq: 'S = \frac{7}{100} \cdot \frac{10}{9} = \frac{7}{90}'
    op: 'Dodajemy oddzieloną na początku część nieokresową $0{,}2 = \frac{2}{10}$ do sumy $S = \frac{7}{90}$'
    why: 'Cała liczba $0{,}2(7)$ jest sumą składnika $0{,}2$ oraz obliczonej sumy nieskończonego szeregu $S$.'
  - label: Krok 4 – Sprowadzenie ułamków do wspólnego mianownika
    eq: '0{,}2(7) = \frac{2}{10} + \frac{7}{90}'
    op: 'Rozszerzamy ułamek $\frac{2}{10}$ przez $9$ do wspólnego mianownika $90$'
    why: 'Wspólny mianownik $90$ pozwala dodać oba ułamki zwykłe.'
  - eq: '0{,}2(7) = \frac{18}{90} + \frac{7}{90}'
    op: 'Dodajemy liczniki i skracamy otrzymany ułamek $\frac{25}{90}$ przez $5$'
    why: 'Zadanie wymaga przedstawienia wyniku w postaci ułamka nieskracalnego.'
  - label: Krok 5 – Postać nieskracalna
    eq: '0{,}2(7) = \frac{5}{18}'
    note: 'Sprawdzenie pisemne: dzieląc $5$ przez $18$, dostajemy kolejno $0{,}2$, resztę $14$, potem $140 : 18 = 7$ z powtarzającą się resztą $14$, czyli dokładnie $0{,}2(7)$.'
result: 'Ułamek dziesiętny okresowy $0{,}2(7)$ jest równy ułamkowi zwykłemu $\frac{5}{18}$.'
```

Drugi niezwykle ważny typ zadań to **równania z nieskończonym szeregiem geometrycznym**, w których niewiadoma $x$ występuje w ilorazie $q$. Pamiętaj: tutaj warunek zbieżności $\lvert q(x) \rvert < 1$ pełni funkcję **dziedziny równania**! Jeśli po rozwiązaniu równania algebraicznego któryś z kandydatów nie spełnia warunku $\lvert q(x) \rvert < 1$, musisz bezwzględnie odrzucić tego kandydata.

```recap
title: Zanim rozwiążesz równanie z szeregiem – przypomnij sobie dziedzinę i nierówności
prompt: Wybierz kartę, jeśli chcesz szybko odświeżyć zasady odrzucania rozwiązań spoza dziedziny.
tabs:
  - label: Dziedzina równania wymiernego
    text: 'Zanim pomnożysz równanie wymierne przez mianownik z niewiadomą, wyznaczasz dziedzinę (wykluczasz wartości zerujące mianownik), a na końcu sprawdzasz, czy wszystkie wyliczone pierwiastki należą do dziedziny.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Nierówności z wartością bezwzględną
    text: 'Nierówność $\lvert w(x) \rvert < a$ (dla $a > 0$) zamieniamy na koniunkcję dwóch nierówności: $-a < w(x) < a$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
    linkLabel: Wróć do nierówności z wartością bezwzględną
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W równaniu z szeregiem geometrycznym sama możliwość zastąpienia lewej strony ułamkiem $\frac{a_1}{1 - q}$ wymaga spełnienia warunku $\lvert q \rvert < 1$. Ten warunek automatycznie zapewnia też $1 - q \neq 0$, a po rozwiązaniu równania służy do odfiltrowania fałszywych pierwiastków.'
```

Prześledź poniższy przykład, w którym jedno z dwóch rozwiązań równania kwadratowego odpada dokładnie z powodu rozbieżności szeregu!

```derivation
title: 'Przykład 2: Równanie z nieskończonym szeregiem geometrycznym'
intro: 'Rozwiąż równanie $x + x^3 + x^5 + x^7 + \dots = \frac{2}{3}$, w którym lewa strona jest sumą nieskończonego szeregu geometrycznego.'
steps:
  - label: Krok 1 – Odczytanie pierwszego wyrazu, ilorazu i warunku zbieżności
    text: 'Pierwszy wyraz szeregu to $a_1 = x$. Dla $x = 0$ lewa strona jest równa $0$, co nie spełnia równania ($0 \neq \frac{2}{3}$), więc $x \neq 0$. Iloraz dwóch kolejnych wyrazów wynosi $q = \frac{x^3}{x}$, czyli $q = x^2$. Zapisujemy warunek zbieżności szeregu.'
    eq: '\lvert x^2 \rvert < 1'
    op: 'Rozwiązujemy nierówność $x^2 < 1$, korzystając z faktu, że $x^2 \ge 0$'
    why: 'Kwadrat liczby rzeczywistej jest nieujemny, więc $\lvert x^2 \rvert = x^2$. Nierówność $x^2 - 1 < 0$ wyznaczy zbiór dopuszczalnych wartości $x$, dla których lewa strona równania w ogóle istnieje.'
  - label: Krok 2 – Dziedzina zbieżności równania
    eq: 'x \in (-1;\; 1)'
    note: 'Dla każdego $x \in (-1;\; 1)$ zachodzi $q = x^2 < 1$, więc możemy zastąpić szereg wzorem $S = \frac{a_1}{1 - q}$.'
    op: 'Podstawiamy $a_1 = x$ oraz $q = x^2$ do wzoru na sumę szeregu i przyrównujemy do $\frac{2}{3}$'
    why: 'Wewnątrz dziedziny $(-1;\; 1)$ nieskończona suma po lewej stronie przyjmuje dokładną wartość ułamka $\frac{x}{1 - x^2}$.'
  - label: Krok 3 – Ułożenie równania algebraicznego
    eq: '\frac{x}{1 - x^2} = \frac{2}{3}'
    op: 'Mnożymy obie strony równania przez $3(1 - x^2)$'
    why: 'Ponieważ w dziedzinie $x \in (-1;\; 1)$ wyrażenie $1 - x^2$ jest ściśle dodatnie, mnożenie przez $3(1 - x^2)$ jest przekształceniem równoważnym, które usuwa mianowniki.'
  - label: Krok 4 – Sprowadzenie do równania kwadratowego
    eq: '3x = 2(1 - x^2)'
    op: 'Wymnażamy nawias po prawej stronie i przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Otrzymamy uporządkowaną postać ogólną trójmianu kwadratowego, gotową do obliczenia wyróżnika $\Delta$.'
  - label: Krok 5 – Postać ogólna równania kwadratowego
    eq: '2x^2 + 3x - 2 = 0'
    op: 'Obliczamy wyróżnik $\Delta = 3^2 - 4 \cdot 2 \cdot (-2)$ oraz pierwiastki równania'
    why: 'Po dodaniu $9 + 16$ otrzymujemy wyróżnik $\Delta = 25$, więc $\sqrt{\Delta} = 5$ i równanie ma dwa wymierne rozwiązania.'
  - label: Krok 6 – Wyznaczenie kandydatów na rozwiązania
    eq: 'x_1 = -2 \qquad \text{lub} \qquad x_2 = \frac{1}{2}'
    note: 'Otrzymujemy $x_1 = \frac{-3 - 5}{4}$ oraz $x_2 = \frac{-3 + 5}{4}$.'
    op: 'Konfrontujemy obu kandydatów z dziedziną zbieżności $x \in (-1;\; 1)$'
    why: 'Równanie kwadratowe może generować pierwiastki, dla których pierwotny szereg jest rozbieżny i nie ma skończonej sumy.'
  - label: Krok 7 – Weryfikacja warunku zbieżności
    text: 'Liczba $x_1 = -2$ nie należy do przedziału $(-1;\; 1)$ – dla $x = -2$ iloraz wynosi $q = 4$ (ponieważ $(-2)^2$ daje $4$), więc szereg $-2 - 8 - 32 - \dots$ jest rozbieżny i kandydata $x_1 = -2$ odrzucamy. Liczba $x_2 = \frac{1}{2}$ należy do przedziału $(-1;\; 1)$ (daje $q = \frac{1}{4}$).'
    eq: 'x = \frac{1}{2}'
    note: 'Sprawdzenie dla $x = \frac{1}{2}$: pierwszy wyraz wynosi $a_1 = \frac{1}{2}$, iloraz wynosi $q = \frac{1}{4}$, a mianownik $1 - \frac{1}{4}$ jest równy $\frac{3}{4}$. Podzielenie $\frac{1}{2}$ przez $\frac{3}{4}$ daje dokładnie $\frac{2}{3}$.'
result: 'Jedynym rozwiązaniem równania $x + x^3 + x^5 + \dots = \frac{2}{3}$ jest liczba $x = \frac{1}{2}$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Szereg naprzemienny w zapisie sigma od indeksu zero
prompt: 'Zbadaj zbieżność szeregu geometrycznego $\sum_{n=0}^{\infty} 6 \cdot \left(-\frac{1}{2}\right)^n$, a jeśli jest zbieżny, oblicz jego sumę.'
hint: 'Wypisz jawnie składniki dla $n = 0$, $n = 1$ oraz $n = 2$, aby poprawnie odczytać pierwszy wyraz $a_1$ i iloraz $q$. Uważaj na znak minus w mianowniku $1 - q$!'
steps:
  - label: Krok 1 – Wypisanie pierwszych wyrazów szeregu
    text: 'Indeks sumowania startuje od $n = 0$. Podstawiamy kolejno $n = 0$, $n = 1$ oraz $n = 2$ do wzoru ogólnego składnika.'
    eq: '6 - 3 + \frac{3}{2} - \frac{3}{4} + \dots'
    op: 'Odczytujemy pierwszy wyraz $a_1$ i iloraz $q$, a następnie sprawdzamy warunek zbieżności $\lvert q \rvert < 1$'
    why: 'Dla $n = 0$ potęga $\left(-\frac{1}{2}\right)^0$ wynosi $1$, więc pierwszy wyraz to $a_1 = 6$, a iloraz $\frac{-3}{6}$ skraca się do $q = -\frac{1}{2}$.'
  - label: Krok 2 – Weryfikacja zbieżności
    eq: '\left\lvert -\frac{1}{2} \right\rvert = \frac{1}{2} < 1'
    op: 'Podstawiamy $a_1 = 6$ oraz $q = -\frac{1}{2}$ do wzoru na sumę szeregu zbieżnego $S = \frac{a_1}{1 - q}$'
    why: 'Warunek zbieżności jest spełniony, więc szereg ma skończoną sumę wyznaczaną wzorem $S = \frac{a_1}{1 - q}$.'
  - label: Krok 3 – Podstawienie do wzoru na sumę
    eq: 'S = \frac{6}{1 - \left(-\frac{1}{2}\right)}'
    op: 'Zamieniamy odejmowanie liczby ujemnej w mianowniku na dodawanie ($1 + \frac{1}{2} = \frac{3}{2}$)'
    why: 'Podwójny minus daje plus, co jest najczęstszym miejscem błędu rachunkowego przy szeregach naprzemiennych.'
  - eq: 'S = \frac{6}{\frac{3}{2}}'
    op: 'Zastępujemy dzielenie przez ułamek $\frac{3}{2}$ mnożeniem przez jego odwrotność $\frac{2}{3}$'
    why: 'Dzielenie liczby całkowitej przez ułamek zwykły jest równoważne pomnożeniu jej przez odwrócony ułamek.'
  - label: Krok 4 – Obliczenie ilorazu
    eq: 'S = 6 \cdot \frac{2}{3}'
    op: 'Skracamy $6$ przez $3$ i mnożymy przez $2$'
    why: 'Dzielenie przez ułamek $\frac{3}{2}$ zastąpiliśmy mnożeniem przez jego odwrotność $\frac{2}{3}$.'
  - label: Krok 5 – Wartość sumy szeregu
    eq: 'S = 4'
result: 'Szereg jest zbieżny (ponieważ $q = -\frac{1}{2}$ spełnia $\lvert q \rvert < 1$), a jego suma wynosi $S = 4$.'
```

```reveal
title: Zadanie 2 – Nieskończony ciąg wpisanych kwadratów
prompt: 'Dany jest kwadrat $K_1$ o boku długości $8\text{ cm}$. Środki boków kwadratu $K_1$ są wierzchołkami kwadratu $K_2$, środki boków kwadratu $K_2$ są wierzchołkami kwadratu $K_3$ i tak dalej w nieskończoność. Oblicz sumę pól wszystkich kwadratów $K_1, K_2, K_3, \dots$ oraz sumę ich obwodów.'
hint: 'Wyznacz bok $a_2$ kwadratu $K_2$ z twierdzenia Pitagorasa dla narożnego trójkąta prostokątnego o przyprostokątnych długości połowy boku $a_1$. Następnie sprawdź osobno iloraz ciągu pól oraz iloraz ciągu obwodów.'
steps:
  - label: Krok 1 – Długość boku, pole i obwód pierwszego i drugiego kwadratu
    text: 'Kwadrat $K_1$ ma bok $a_1 = 8\text{ cm}$, więc jego pole wynosi $P_1 = 64\text{ cm}^2$, a obwód wynosi $L_1 = 32\text{ cm}$. Środki dwóch sąsiednich boków kwadratu $K_1$ odcinają w każdym narożniku przystający trójkąt prostokątny równoramienny o przyprostokątnych równych $4\text{ cm}$ i $4\text{ cm}$ oraz kątach ostrych po $45^\circ$ (dlatego $K_2$ ma wszystkie cztery boki równe i kąty wewnętrzne po $180^\circ - 45^\circ - 45^\circ = 90^\circ$, czyli jest kwadratem). Bok $a_2$ kwadratu $K_2$ jest przeciwprostokątną narożnego trójkąta.'
    eq: 'a_2 = \sqrt{4^2 + 4^2}'
    note: 'Po obliczeniu sumy pod pierwiastkiem otrzymujemy $a_2 = \sqrt{32}\text{ cm}$, czyli $a_2 = 4\sqrt{2}\text{ cm}$.'
    op: 'Obliczamy pole $P_2$ i obwód $L_2$ kwadratu $K_2$ oraz wyznaczamy ilorazy obu ciągów geometrycznych'
    why: 'Każdy kolejny kwadrat powstaje w identyczny sposób (w tej samej skali podobieństwa $k = \frac{a_2}{a_1}$), więc zarówno obwody, jak i pola tworzą ciągi geometryczne.'
  - label: Krok 2 – Iloraz ciągu pól i suma wszystkich pól
    text: 'Pole kwadratu $K_2$ wynosi $P_2 = 32\text{ cm}^2$ (ponieważ $(4\sqrt{2})^2$ daje $32$). Iloraz ciągu pól $\frac{32}{64}$ skraca się do $q_P = \frac{1}{2}$. Ponieważ $\left\lvert \frac{1}{2} \right\rvert < 1$, szereg pól jest zbieżny.'
    eq: 'S_P = \frac{64}{1 - \frac{1}{2}}'
    op: 'Obliczamy różnicę w mianowniku ($1 - \frac{1}{2} = \frac{1}{2}$) i dzielimy $64$ przez $\frac{1}{2}$'
    why: 'Dzielenie przez $\frac{1}{2}$ jest równoważne pomnożeniu przez $2$.'
  - eq: 'S_P = 128\text{ cm}^2'
    op: 'Wyznaczamy iloraz ciągu obwodów $q_L$ i sprawdzamy warunek zbieżności'
    why: 'Obwód skaluje się liniowo z bokiem, więc iloraz ciągu obwodów jest równy skali podobieństwa boków $q_L = \frac{a_2}{a_1}$.'
  - label: Krok 3 – Zbieżność i wzór na sumę obwodów
    text: 'Obwód kwadratu $K_2$ wynosi $L_2 = 16\sqrt{2}\text{ cm}$, więc iloraz ciągu obwodów $\frac{16\sqrt{2}}{32}$ skraca się do $q_L = \frac{\sqrt{2}}{2}$. Ponieważ $\sqrt{2} < 2$, mamy $0 < \frac{\sqrt{2}}{2} < 1$, więc szereg obwodów również jest zbieżny.'
    eq: 'S_L = \frac{32}{1 - \frac{\sqrt{2}}{2}}'
    op: 'Sprowadzamy mianownik do wspólnego mianownika $2$ i zamieniamy ułamek piętrowy na zwykły'
    why: 'Zapis $1 - \frac{\sqrt{2}}{2} = \frac{2 - \sqrt{2}}{2}$ pozwala pomnożyć $32$ przez odwrotność $\frac{2}{2 - \sqrt{2}}$.'
  - eq: 'S_L = \frac{64}{2 - \sqrt{2}}'
    op: 'Mnożymy licznik i mianownik przez wyrażenie sprzężone $2 + \sqrt{2}$'
    why: 'Rozszerzenie ułamka przez $2 + \sqrt{2}$ usuwa pierwiastek z mianownika dzięki wzorowi $(A - B)(A + B) = A^2 - B^2$.'
  - label: Krok 4 – Usunięcie niewymierności z mianownika
    eq: 'S_L = \frac{64}{2 - \sqrt{2}} \cdot \frac{2 + \sqrt{2}}{2 + \sqrt{2}}'
    op: 'Stosujemy w mianowniku wzór na różnicę kwadratów $(2 - \sqrt{2})(2 + \sqrt{2}) = 4 - 2 = 2$ i skracamy $64$ przez $2$'
    why: 'Po skróceniu $64$ przez $2$ znika cały ułamek i zostaje proste wyrażenie z nawiasem.'
  - eq: 'S_L = 32(2 + \sqrt{2})\text{ cm}'
    op: 'Wymnażamy nawias w celu zapisania sumy w rozwiniętej postaci'
    why: 'Oba zapisy są równoważne, a rozwinięta postać $(64 + 32\sqrt{2})\text{ cm}$ ułatwia bezpośrednie szacowanie liczbowe.'
  - label: Krok 5 – Ostateczna suma obwodów
    eq: 'S_L = (64 + 32\sqrt{2})\text{ cm}'
result: 'Suma pól wszystkich kwadratów wynosi $S_P = 128\text{ cm}^2$, a suma ich obwodów wynosi $S_L = (64 + 32\sqrt{2})\text{ cm}$.'
```

```reveal
title: Zadanie 3 – Zbieżność szeregu z parametrem i wyznaczenie jego wartości
prompt: 'Wyznacz wszystkie wartości parametru $m$, dla których szereg geometryczny $\sum_{n=1}^{\infty} 4 \cdot \left(\frac{2m - 1}{3}\right)^{n-1}$ jest zbieżny, a następnie wyznacz taką wartość parametru $m$, dla której suma tego szeregu wynosi $6$.'
hint: 'Odczytaj pierwszy wyraz $a_1 = 4$ oraz iloraz $q = \frac{2m - 1}{3}$. Zapisz podwójną nierówność $-1 < q < 1$, a po rozwiązaniu równania na sumę sprawdź, czy otrzymane $m$ mieści się w wyznaczonym przedziale.'
steps:
  - label: Krok 1 – Warunek zbieżności szeregu
    text: 'Dla $n = 1$ otrzymujemy pierwszy wyraz $a_1 = 4$ (ponieważ wykładnik $n - 1$ wynosi $0$), a każdy kolejny wyraz mnożymy przez $q = \frac{2m - 1}{3}$. Ponieważ $a_1 \neq 0$, szereg jest zbieżny wtedy i tylko wtedy, gdy $\lvert q \rvert < 1$.'
    eq: '\left\lvert \frac{2m - 1}{3} \right\rvert < 1'
    op: 'Zastępujemy nierówność z wartością bezwzględną podwójną nierównością'
    why: 'Wartość bezwzględna liczby jest mniejsza od $1$ dokładnie wtedy, gdy liczba ta leży między $-1$ a $1$.'
  - label: Krok 2 – Wyznaczenie przedziału zbieżności
    eq: '-1 < \frac{2m - 1}{3} < 1'
    op: 'Mnożymy wszystkie trzy strony przez $3$, dodajemy $1$, a następnie dzielimy przez $2$'
    why: 'Wszystkie operacje wykonujemy przez liczby dodatnie, więc zwroty obu nierówności pozostają bez zmian: najpierw $-3 < 2m - 1 < 3$, potem $-2 < 2m < 4$.'
  - label: Krok 3 – Zbiór parametrów dających szereg zbieżny
    eq: '-1 < m < 2'
    note: 'Szereg jest zbieżny dla każdego $m \in (-1;\; 2)$.'
    op: 'Dla $m \in (-1;\; 2)$ układamy równanie z warunku $S = 6$'
    why: 'Wewnątrz przedziału $(-1;\; 2)$ wolno zastosować wzór $S = \frac{a_1}{1 - q}$.'
  - label: Krok 4 – Równanie na sumę równą 6
    eq: '\frac{4}{1 - \frac{2m - 1}{3}} = 6'
    op: 'Sprowadzamy mianownik po lewej stronie do wspólnego mianownika $3$'
    why: 'Po zapisaniu jedynki jako $\frac{3}{3}$ otrzymujemy ułamek $\frac{3 - (2m - 1)}{3}$, czyli $\frac{4 - 2m}{3}$; pamiętamy o zmianie znaku przy odejmowaniu całego wyrażenia $(2m - 1)$.'
  - label: Krok 5 – Uproszczenie ułamka piętrowego
    eq: '\frac{12}{4 - 2m} = 6'
    op: 'Mnożymy obie strony równania przez $4 - 2m$ i dzielimy przez $6$'
    why: 'Dla $m \in (-1;\; 2)$ wyrażenie $4 - 2m$ jest ściśle dodatnie (ponieważ $2m < 4$), więc dzielenie i mnożenie jest w pełni bezpieczne i przekształca równanie do postaci liniowej $2 = 4 - 2m$.'
  - eq: '2 = 4 - 2m'
    op: 'Przenosimy $-2m$ na lewą stronę i $2$ na prawą stronę, a następnie dzielimy przez $2$'
    why: 'Po uporządkowaniu otrzymujemy $2m = 2$, skąd łatwo wyznaczamy $m$.'
  - label: Krok 6 – Wyznaczenie wartości m i kontrola dziedziny
    eq: 'm = 1'
    note: 'Liczba $m = 1$ należy do przedziału zbieżności $(-1;\; 2)$. Sprawdzenie: dla $m = 1$ iloraz wynosi $q = \frac{1}{3}$, a podzielenie $4$ przez $\frac{2}{3}$ daje dokładnie sumę $S = 6$.'
result: 'Szereg jest zbieżny dla $m \in (-1;\; 2)$, a jego suma wynosi $6$ dla $m = 1$.'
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
