---
title: "Ciągi w zadaniach: trzy kolejne wyrazy, monotoniczność i zadania tekstowe"
requirements: ["I.10"]
minutes: 45
status: szkic
goals:
  - 'zastosujesz zależności trzech kolejnych wyrazów ($2b = a + c$ i $b^2 = a \cdot c$) do rozwiązywania zadań z parametrem,'
  - 'zweryfikujesz otrzymane rozwiązania pod kątem dodatkowych założeń, takich jak monotoniczność ciągu i niezerowość wyrazów,'
  - 'rozwiążesz zadania mieszane, w których po zmianie wyrazów ciąg arytmetyczny przechodzi w geometryczny,'
  - 'przełożysz zadania tekstowe o ratach, miejscach na widowni i zmianach procentowych na poprawny model ciągu.'
keywords: [trzy kolejne wyrazy, równanie z parametrem, ciąg arytmetyczny, ciąg geometryczny, zadania tekstowe, zmiana procentowa, raty malejące]
---

## Jak rozpoznać ciąg ukryty w treści zadania?

W prawdziwych problemach i zadaniach egzaminacyjnych rzadko pojawia się gotowa tabliczka z napisem „oto $a_1 = 5$ oraz $r = 3$, oblicz $S_{10}$”. Znacznie częściej dostajesz zagadkę słowną albo układ z parametrem: „Samochód wart $80\,000\text{ zł}$ co roku traci $15\%$ wartości” albo „Liczby $x - 1$, $x + 2$, $3x$ tworzą rosnący ciąg geometryczny – znajdź $x$”.

Żeby rozwiązywać takie zadania szybko i bezbłędnie, wystarczy opanować **trzy sprawdzone strategie** i znać cztery klasyczne pułapki, w które najłatwiej wpaść w pośpiechu.

## Strategia 1: trzy kolejne wyrazy z parametrem (i pułapka weryfikacji!)

Gdy w zadaniu pojawiają się trzy kolejne wyrazy $(a, b, c)$ zapisane za pomocą niewiadomej $x$, niemal zawsze zaczynasz od jednego z dwóch równań:

- jeśli ciąg jest **arytmetyczny**: $2b = a + c$ (czyli $b = \frac{a + c}{2}$),
- jeśli ciąg jest **geometryczny** (o wyrazach niezerowych): $b^2 = a \cdot c$.

Brzmi jak bułka z masłem? Uwaga – równanie $b^2 = a \cdot c$ bywa podstępne i potrafi wyprodukować **fałszywe lub niepasujące rozwiązania**!

```callout
kind: uwaga
title: Dwie krytyczne pułapki w warunku b² = a · c
text: 'Po pierwsze, warunek $b^2 = a \cdot c$ jest równoważny istnieniu ciągu geometrycznego o wyrazach niezerowych dopiero wtedy, gdy **wszystkie trzy wyrazy są różne od zera** ($a \neq 0$, $b \neq 0$, $c \neq 0$)! Na przykład liczby $0, 0, 5$ spełniają równanie $0^2 = 0 \cdot 5$, ale nie tworzą ciągu geometrycznego, bo żaden mnożnik $q$ nie zamieni zera w piątkę (a układ $5, 0, 0$ ma zera, więc w zadaniach o ciągach o wyrazach niezerowych też odpada). Po drugie, równanie kwadratowe daje zazwyczaj dwa rozwiązania $x_1$ i $x_2$: jedno może dać ciąg rosnący, a drugie malejący albo naprzemienny. **Zawsze podstaw wszystkie znalezione wartości $x$ z powrotem do wszystkich trzech wyrazów!**'
```

```derivation
title: 'Przykład rozwiązany: kiedy trzeba odrzucić drugie rozwiązanie?'
intro: 'Liczby $x - 1$, $x + 2$, $3x$ są w podanej kolejności trzema kolejnymi wyrazami **rosnącego** ciągu geometrycznego. Wyznacz $x$ oraz te trzy wyrazy.'
steps:
  - label: 'Krok 1 – Warunek trzech kolejnych wyrazów ($b^2 = a \cdot c$)'
    eq: '(x + 2)^2 = (x - 1) \cdot 3x'
    op: 'Rozwijamy obie strony równania'
    why: 'Po lewej stosujemy wzór skróconego mnożenia $(x + 2)^2$, a po prawej wymnażamy nawias przez $3x$.'
  - eq: 'x^2 + 4x + 4 = 3x^2 - 3x'
    op: 'Przenosimy wszystkie wyrazy na jedną stronę'
    why: 'Otrzymujemy standardową postać ogólną równania kwadratowego $ax^2 + bx + c = 0$.'
  - eq: '2x^2 - 7x - 4 = 0'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$'
    why: 'Współczynniki wynoszą $a = 2$, $b = -7$ oraz $c = -4$.'
  - label: 'Krok 2 – Wyróżnik i pierwiastki równania'
    eq: '\Delta = (-7)^2 - 4 \cdot 2 \cdot (-4) = 49 + 32 = 81'
    note: 'Stąd $\sqrt{\Delta} = 9$.'
    op: 'Obliczamy pierwszy pierwiastek $x_1$'
    why: 'Stosujemy wzór $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$ dla $2a = 4$.'
  - eq: 'x_1 = \frac{7 + 9}{4} = 4'
    op: 'Obliczamy drugi pierwiastek $x_2$'
    why: 'Bierzemy znak minus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{7 - 9}{4} = -\frac{1}{2}'
    op: 'Weryfikujemy oba wyniki, podstawiając je z powrotem do wyrazów $x - 1$, $x + 2$, $3x$'
    why: 'Treść zadania wymaga ciągu **rosnącego** – samo rozwiązanie równania kwadratowego tego nie gwarantuje!'
  - label: 'Krok 3 – Weryfikacja dla $x_1 = 4$'
    text: 'Otrzymujemy wyrazy $4 - 1 = 3$, $4 + 2 = 6$ oraz $3 \cdot 4 = 12$:'
    eq: '(3,\ 6,\ 12) \quad (q = 2)'
    note: 'Ciąg jest **rosnący** – spełnia wszystkie warunki zadania.'
    op: 'Sprawdzamy drugie rozwiązanie $x_2 = -\frac{1}{2}$'
    why: 'Musimy sprawdzić, czy druga wartość również daje ciąg rosnący, czy należy ją odrzucić.'
  - label: 'Krok 4 – Weryfikacja dla $x_2 = -\frac{1}{2}$'
    text: 'Po podstawieniu $x_2 = -\frac{1}{2}$ wyrazy wynoszą:'
    eq: '\left(-\frac{3}{2},\ \frac{3}{2},\ -\frac{3}{2}\right) \quad (q = -1)'
    note: 'To ciąg **naprzemienny** (niemonotoniczny), więc rozwiązanie $x_2 = -\frac{1}{2}$ odrzucamy!'
result: 'Jedynym rozwiązaniem spełniającym warunki zadania jest **$x = 4$**, a szukane wyrazy to **$3, 6, 12$**.'
```

## Strategia 2: zadania mieszane (arytmetyczny zmienia się w geometryczny)

To absolutny klasyk egzaminacyjny: masz trzy liczby tworzące ciąg arytmetyczny, znasz ich sumę, a po drobnej modyfikacji stają się ciągiem geometrycznym. Zamiast wprowadzać trzy niewiadome $a, b, c$ albo niewygodne $a_1, a_1 + r, a_1 + 2r$, użyj **sprytnego zapisu symetrycznego**:

$$
b - r,\qquad b,\qquad b + r
$$

Dlaczego ten zapis jest taki potężny? Bo kiedy dodasz wszystkie trzy liczby, różnice $-r$ i $+r$ znoszą się błyskawicznie i od razu dostajesz środkowy wyraz $b$!

Prześledźmy to na konkretnym zadaniu: *Trzy liczby, których suma wynosi $15$, tworzą ciąg arytmetyczny. Jeżeli od pierwszej odejmiemy $1$, od drugiej odejmiemy $1$, a do trzeciej dodamy $1$, otrzymamy trzy kolejne wyrazy ciągu geometrycznego. Wyznacz te liczby.*

```derivation
title: 'Przykład: zadanie mieszane w pięciu czystych krokach'
intro: 'Oznaczamy szukane trzy liczby ciągu arytmetycznego symetrycznie jako $b - r$, $b$ oraz $b + r$.'
steps:
  - label: 'Krok 1 – Wykorzystanie sumy wyrazów (znika jedna niewiadoma!)'
    eq: '(b - r) + b + (b + r) = 15'
    op: 'Redukujemy $-r$ oraz $+r$'
    why: 'Właśnie dlatego wybraliśmy zapis symetryczny: niewiadoma $r$ znika z sumy w jednym ruchu.'
  - eq: '3b = 15'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Wyznaczamy od razu środkowy wyraz $b$.'
  - eq: 'b = 5'
    note: 'Nasze trzy liczby ciągu arytmetycznego to $5 - r$, $5$ oraz $5 + r$.'
    op: 'Wykonujemy modyfikacje podane w treści zadania'
    why: 'Odejmujemy $1$ od pierwszego i drugiego wyrazu oraz dodajemy $1$ do trzeciego wyrazu.'
  - label: 'Krok 2 – Wyrazy po zmianie (ciąg geometryczny)'
    text: 'Po przekształceniu otrzymujemy kolejno $(5 - r) - 1$, $5 - 1$ oraz $(5 + r) + 1$, czyli:'
    eq: '4 - r,\quad 4,\quad 6 + r'
    op: 'Zapisujemy warunek trzech kolejnych wyrazów ciągu geometrycznego $b^2 = a \cdot c$'
    why: 'Nowa trójka tworzy ciąg geometryczny, więc kwadrat środkowego wyrazu równa się iloczynowi skrajnych.'
  - label: 'Krok 3 – Równanie kwadratowe względem $r$'
    eq: '4^2 = (4 - r)(6 + r)'
    op: 'Wymnażamy nawiasy po prawej stronie'
    why: 'Po wymnożeniu każdego wyrazu dostajemy $24 + 4r - 6r - r^2$, co po redukcji daje $24 - 2r - r^2$.'
  - eq: '16 = 24 - 2r - r^2'
    op: 'Przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Porządkujemy równanie tak, aby współczynnik przy $r^2$ był dodatni.'
  - eq: 'r^2 + 2r - 8 = 0'
    op: 'Rozkładamy trójmian na czynniki'
    why: 'Szukamy dwóch liczb o iloczynie $-8$ i sumie $2$: to $4$ oraz $-2$ (można też policzyć $\Delta = 36$).'
  - eq: '(r + 4)(r - 2) = 0'
    op: 'Odczytujemy oba rozwiązania i sprawdzamy każdą trójkę'
    why: 'W zadaniu nie narzucono monotoniczności, więc musimy sprawdzić, czy obie wartości $r$ dają poprawne ciągi o wyrazach niezerowych.'
  - label: 'Krok 4 – Weryfikacja obu rozwiązań'
    eq: 'r = 2 \quad \text{lub} \quad r = -4'
    note: 'Dla $r = 2$: ciąg arytmetyczny to $3, 5, 7$ (po zmianach $2, 4, 8$, iloraz $q = 2$). Dla $r = -4$: ciąg arytmetyczny to $9, 5, 1$ (po zmianach $8, 4, 2$, iloraz $q = \frac{1}{2}$).'
result: 'Warunki zadania spełniają **obie trójki liczb**: **$3, 5, 7$** oraz **$9, 5, 1$** (zapis symetryczny $b - r, b, b + r$ skrócił obliczenia o połowę!).'
```

## Strategia 3: słownik tłumaczący zadania tekstowe na język ciągów

Skąd wiadomo, czy historia z życia kryje w sobie ciąg arytmetyczny, czy geometryczny? Wystarczy wyłapać słowa-klucze opisujące zmianę między kolejnymi etapami:

| Sytuacja w zadaniu | Słowo-klucz | Ukryty model matematyczny |
|---|---|---|
| Rzędy foteli w amfiteatrze, stos cegieł | „w każdym kolejnym rzędzie o $4$ więcej” | **Ciąg arytmetyczny** ($r = +4$); łączna liczba miejsc to suma $S_n$. |
| Spłata długu w malejących ratach | „każda kolejna rata jest o $50\text{ zł}$ mniejsza” | **Ciąg arytmetyczny** ($r = -50$); całkowity dług to suma $S_n$. |
| Wzrost populacji, podwyżki procentowe | „rośnie każdego roku o $12\%$” | **Ciąg geometryczny** o ilorazie $q = 1{,}12$ (czyli $1 + 0{,}12$). |
| Spadek wartości samochodu, rozpad | „traci każdego roku $15\%$ wartości” | **Ciąg geometryczny** o ilorazie $q = 0{,}85$ (czyli $1 - 0{,}15$). |

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: Fotele w amfiteatrze i wartość auta
caption: 'Kliknij słupek albo przesuń suwak, żeby zobaczyć rachunek dla wybranego wyrazu. Uważaj na numerację: przy aucie pierwszy słupek to rok 0 – chwila zakupu.'
height: 460
params: { tryb: ciagi, rodzaj: arytmetyczny, a1: 20, r: 4, ile: 15 }
controls:
  - { id: n, label: 'Numer rzędu albo roku', type: slider, min: 0, max: 15, step: 1, value: 15 }
steps:
  - title: 'Rzędy: o 4 fotele więcej'
    text: 'Rząd po rzędzie przybywa $4$ fotele: ciąg arytmetyczny $a_1 = 20$, $r = 4$. Ostatni, piętnasty rząd: $a_{15} = 20 + 14 \cdot 4 = 76$.'
    state: { rodzaj: arytmetyczny, a1: 20, r: 4, ile: 15, n: 15, od: 1, litera: a }
  - title: Wszystkie miejsca – suma
    text: 'Ten sam ciąg od końca na słupkach: każda kolumna ma $20 + 76 = 96$ foteli, a kolumn jest $15$. Zatem $S_{15} = \frac{20 + 76}{2} \cdot 15 = 720$.'
    focus: suma
    state: { rodzaj: arytmetyczny, a1: 20, r: 4, ile: 15, n: 0, suma: true, od: 1, litera: a }
  - title: 'Auto: razy 0,85 co rok'
    text: 'Strata $15\%$ to mnożenie przez $q = 0{,}85$. Pierwszy słupek to cena zakupu $V_0 = 80\,000\text{ zł}$, więc stan po $3$ latach to **czwarty** słupek: $V_3 = 80\,000 \cdot 0{,}85^3 = 49\,130\text{ zł}$.'
    state: { rodzaj: geometryczny, a1: 80000, q: 0.85, ile: 4, n: 3, od: 0, litera: V, jednostka: zł }
  - title: Trzy razy 15% to nie 45%
    text: 'Słupki A: auto traciłoby co rok $15\%$ **ceny zakupu**, czyli $12\,000\text{ zł}$ – po $3$ latach zostałoby $44\,000\text{ zł}$. Słupki B: każde $15\%$ liczy się od coraz mniejszej kwoty, więc zostaje $49\,130\text{ zł}$.'
    state: { rodzaj: oba, a1: 80000, r: -12000, q: 0.85, ile: 4, n: 3, od: 0, litera: V, jednostka: zł, nazwy: 'A;B', okres: rok }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Rzędy foteli albo wartość auta w kolejnych latach.'
  - id: krok
    name: Krok między wyrazami
    text: 'Stopień $+4$ (ciąg arytmetyczny) albo łuk $\cdot 0{,}85$ (ciąg geometryczny).'
  - id: suma
    name: Suma metodą Gaussa
    text: 'Ten sam ciąg od końca: każda kolumna ma wysokość $a_1 + a_n$.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij słupek – u góry rachunek. Przy aucie numer słupka to liczba lat od zakupu.'
```

```derivation
title: 'Przykład 1: Amfiteatr (ciąg arytmetyczny)'
intro: 'W pierwszym rzędzie amfiteatru stoi $20$ foteli, a w każdym kolejnym rzędzie o $4$ fotele więcej niż w poprzednim. Łącznie jest $15$ rzędów. Ile miejsc mieści się w ostatnim rzędzie, a ile w całym amfiteatrze?'
steps:
  - label: 'Krok 1 – Liczba foteli w ostatnim (15.) rzędzie'
    text: 'Mamy ciąg arytmetyczny o danych $a_1 = 20$, $r = 4$ oraz $n = 15$. Podstawiamy do wzoru ogólnego $a_n = a_1 + (n - 1)r$:'
    eq: 'a_{15} = 20 + (15 - 1) \cdot 4'
    op: 'Obliczamy $14 \cdot 4 = 56$ i dodajemy $20$'
    why: 'Między 1. a 15. rzędem jest dokładnie $14$ kroków o $+4$ fotele.'
  - eq: 'a_{15} = 20 + 56 = 76\text{ foteli}'
    op: 'Obliczamy łączną liczbę miejsc ze wzoru $S_n = \frac{a_1 + a_n}{2} \cdot n$'
    why: 'Skoro znamy już pierwszy ($a_1 = 20$) i ostatni ($a_{15} = 76$) wyraz, najwygodniej użyć wzoru ze średnią arytmetyczną wyrazów skrajnych.'
  - label: 'Krok 2 – Łączna liczba miejsc w amfiteatrze'
    eq: 'S_{15} = \frac{20 + 76}{2} \cdot 15'
    op: 'Dzielimy sumę $96$ przez $2$'
    why: 'Średnio w jednym rzędzie stoją $\frac{96}{2} = 48$ fotele.'
  - eq: 'S_{15} = 48 \cdot 15 = 720\text{ miejsc}'
result: 'W 15. rzędzie stoi **$76$ foteli**, a w całym amfiteatrze mieści się **$720$ miejsc**.'
```

### Przykład 2: spadek wartości auta i najgroźniejsza pułapka indeksowania!

Nowy samochód kosztuje $80\,000\text{ zł}$. Zakładamy, że każdego roku traci $15\%$ swojej wartości z roku poprzedniego. Ile będzie wart po $3$ latach?

```callout
kind: uwaga
title: 'Dwie pułapki naraz: mnożnik 0,85 i numerowanie wyrazów (a₄ zamiast a₃!)'
text: 'Po pierwsze, jeśli coś traci $15\%$ wartości, to **zostaje** $100\% - 15\% = 85\%$ tej wartości! Dlatego iloraz ciągu geometrycznego wynosi $q = 0{,}85$ (czyli $1 - 0{,}15$), a nie $0{,}15$ (pomnożenie przez $0{,}15$ oznaczałoby stratę aż $85\%$ ceny w jeden rok!). Po drugie, uważaj na indeksowanie w ciągu $a_n = a_1 \cdot q^{n-1}$: jeśli za $a_1$ przyjmiesz cenę zakupu ($80\,000\text{ zł}$ w dniu zero), to po $1.$ roku auto ma wartość $a_2$, po $2.$ roku $a_3$, a **po $3$ latach jest to już czwarty wyraz $a_4 = a_1 \cdot q^3$**, a nie $a_3$! Aby uniknąć pomyłki o jeden rok, najlepiej oznaczyć cenę początkową w chwili $t = 0$ symbolem $V_0$ (wtedy po $k$ latach mamy $V_k = V_0 \cdot q^k$) albo przyjąć za $a_1$ wartość dopiero po pierwszym roku (wtedy $a_1 = 68\,000\text{ zł}$, a po $3$ latach $a_3 = a_1 \cdot q^2$, co również daje $49\,130\text{ zł}$).'
```

```derivation
title: 'Przykład 2: Wartość samochodu po 3 latach (wzorem i rok po roku)'
intro: 'Cena początkowa wynosi $V_0 = 80\,000\text{ zł}$, a roczny mnożnik przy spadku o $15\%$ wynosi $q = 0{,}85$.'
steps:
  - label: 'Obliczenie bezpośrednie ze wzoru $V_3 = V_0 \cdot q^3$'
    eq: 'V_3 = 80\,000 \cdot (0{,}85)^3'
    op: 'Podnosimy $0{,}85$ do potęgi trzeciej'
    why: 'W ciągu $3$ pełnych lat cena mnoży się przez $0{,}85$ dokładnie trzy razy.'
  - eq: 'V_3 = 80\,000 \cdot 0{,}614125 = 49\,130\text{ zł}'
    op: 'Sprawdzamy ten sam mechanizm krok po kroku – po 1. roku'
    why: 'Weryfikacja rok po roku pokazuje, dlaczego co roku $15\%$ liczy się od mniejszej kwoty.'
  - label: 'Kontrola rok po roku'
    text: 'Po $1.$ roku ($V_1$, odpowiednik $a_2$):'
    eq: 'V_1 = 80\,000 \cdot 0{,}85 = 68\,000\text{ zł}'
    op: 'Obliczamy wartość po 2. roku ($V_2$, odpowiednik $a_3$)'
    why: 'Kolejny spadek o $15\%$ obliczamy od wartości po pierwszym roku ($68\,000\text{ zł}$).'
  - eq: 'V_2 = 68\,000 \cdot 0{,}85 = 57\,800\text{ zł}'
    op: 'Obliczamy wartość po 3. roku ($V_3$, odpowiednik $a_4$)'
    why: 'Mnożymy wartość po drugim roku przez $0{,}85$.'
  - eq: 'V_3 = 57\,800 \cdot 0{,}85 = 49\,130\text{ zł}'
result: 'Po $3$ latach samochód będzie wart **$49\,130\text{ zł}$**.'
```

Zauważ ważną intuicję: trzy kolejne spadki po $15\%$ **nie dają** łącznego spadku o $3 \cdot 15\% = 45\%$ (wtedy zostałoby $44\,000\text{ zł}$), tylko mniejszy spadek o ok. $38{,}6\%$, ponieważ w każdym kolejnym roku te $15\%$ liczy się od coraz mniejszej kwoty!

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Parametr w ciągu arytmetycznym'
prompt: 'Liczby $2x - 1$, $x + 5$, $3x + 2$ są w podanej kolejności trzema kolejnymi wyrazami ciągu arytmetycznego. Wyznacz $x$ oraz różnicę $r$ tego ciągu.'
hint: 'Zastosuj zależność $2b = a + c$ dla $a = 2x - 1$, $b = x + 5$ i $c = 3x + 2$.'
steps:
  - label: 'Krok 1 – Warunek trzech kolejnych wyrazów ($2b = a + c$)'
    eq: '2(x + 5) = (2x - 1) + (3x + 2)'
    op: 'Opuszczamy nawiasy i redukujemy wyrazy podobne'
    why: 'Po lewej mnożymy oba składniki przez $2$, a po prawej dodajemy wyrazy z $x$ i liczby.'
  - eq: '2x + 10 = 5x + 1'
    op: 'Odejmujemy $2x$ oraz $1$ od obu stron równania'
    why: 'Grupujemy wyrazy z niewiadomą po prawej, a liczby po lewej stronie.'
  - eq: '9 = 3x'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Wyznaczamy wartość parametru $x$.'
  - eq: 'x = 3'
    op: 'Podstawiamy $x = 3$ do wszystkich trzech wyrazów ciągu'
    why: 'Aby znaleźć różnicę $r$ (i sprawdzić poprawność wyniku), wyznaczamy konkretne liczby.'
  - label: 'Krok 2 – Obliczenie wyrazów i różnicy $r$'
    text: 'Otrzymujemy kolejno $2 \cdot 3 - 1 = 5$, $3 + 5 = 8$ oraz $3 \cdot 3 + 2 = 11$. Liczymy różnicę:'
    eq: 'r = 8 - 5 = 3'
    note: 'Sprawdzenie trzeciego wyrazu: $8 + 3 = 11$. Zgadza się!'
result: 'Szukany parametr wynosi **$x = 3$**, wyrazy ciągu to $5, 8, 11$, a różnica wynosi **$r = 3$**.'
```

```reveal
title: 'Zadanie 2: Spłata pożyczki w ratach malejących'
prompt: 'Bezprocentową pożyczkę w wysokości $4500\text{ zł}$ trzeba spłacić w $10$ comiesięcznych ratach tak, aby każda kolejna rata była o $50\text{ zł}$ mniejsza od poprzedniej. Oblicz wysokość pierwszej oraz ostatniej raty.'
hint: 'Raty tworzą ciąg arytmetyczny o $n = 10$, $r = -50$ i znanej sumie $S_{10} = 4500$. Użyj wzoru $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$.'
steps:
  - label: 'Krok 1 – Podstawienie danych do wzoru na sumę $S_{10}$'
    text: 'Mamy $n = 10$, $r = -50$ oraz $S_{10} = 4500$:'
    eq: '\frac{2a_1 + 9 \cdot (-50)}{2} \cdot 10 = 4500'
    op: 'Skracamy $10$ przez mianownik $2$ i obliczamy $9 \cdot (-50) = -450$'
    why: 'Usunięcie mianownika od razu upraszcza równanie.'
  - eq: '(2a_1 - 450) \cdot 5 = 4500'
    op: 'Dzielimy obie strony równania przez $5$'
    why: 'Dzielenie przez $5$ jest szybsze i prostsze niż wymnażanie nawiasu.'
  - eq: '2a_1 - 450 = 900'
    op: 'Dodajemy $450$ do obu stron'
    why: 'Przenosimy wyraz wolny na prawą stronę.'
  - eq: '2a_1 = 1350'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy wysokość pierwszej raty $a_1$.'
  - eq: 'a_1 = 675\text{ zł}'
    op: 'Obliczamy ostatnią (dziesiątą) ratę ze wzoru $a_{10} = a_1 + 9r$'
    why: 'Między pierwszą a dziesiątą ratą rata maleje o $50\text{ zł}$ dokładnie dziewięć razy.'
  - label: 'Krok 2 – Wysokość ostatniej raty'
    eq: 'a_{10} = 675 + 9 \cdot (-50)'
    op: 'Wykonujemy mnożenie i odejmowanie'
    why: 'Obliczamy $675 - 450$.'
  - eq: 'a_{10} = 225\text{ zł}'
    note: 'Szybkie sprawdzenie sumy: $\frac{675 + 225}{2} \cdot 10 = 450 \cdot 10 = 4500\text{ zł}$.'
result: 'Pierwsza rata wynosi **$675\text{ zł}$**, a ostatnia (dziesiąta) rata wynosi **$225\text{ zł}$**.'
```

```reveal
title: 'Zadanie 3: Rower elektryczny i spadek wartości o 20%'
prompt: 'Cena nowego roweru elektrycznego wynosi $10\,000\text{ zł}$. Zakładamy, że każdego roku jego wartość spada o $20\%$. Ile będzie wart ten rower dokładnie po $3$ latach?'
hint: 'Ustal właściwy mnożnik roczny ($100\% - 20\% = 80\%$, czyli $q = 0{,}8$) i pomnóż cenę początkową przez $q^3$ (to $3$ pełne spadki po roku).'
steps:
  - label: 'Krok 1 – Ustalenie rocznego mnożnika $q$'
    text: 'Skoro każdego roku rower traci $20\%$ wartości, pozostaje $80\%$ wartości z roku poprzedniego:'
    eq: 'q = 1 - 0{,}20 = 0{,}8'
    op: 'Zapisujemy wartość po $3$ pełnych latach ze wzoru $V_3 = V_0 \cdot q^3$'
    why: 'Cena początkowa w chwili zakupu to $V_0 = 10\,000\text{ zł}$ (odpowiednik $a_1$), więc po $3$ latach mnożymy przez $q$ trzy razy (odpowiednik $a_4 = a_1 \cdot q^3$).'
  - label: 'Krok 2 – Obliczenie wartości po 3 latach'
    eq: 'V_3 = 10\,000 \cdot (0{,}8)^3'
    op: 'Obliczamy potęgę $(0{,}8)^3 = 0{,}512$'
    why: 'Ponieważ $8^3 = 512$, przesuwamy przecinek o trzy miejsca w lewo.'
  - eq: 'V_3 = 10\,000 \cdot 0{,}512 = 5\,120\text{ zł}'
result: 'Dokładnie po $3$ latach rower elektryczny będzie wart **$5\,120\text{ zł}$**.'
```

## Ułóż plan rozwiązania zadania z parametrem

```order
task: Ułóż we właściwej kolejności etapy bezpiecznego rozwiązywania zadania o trzech kolejnych wyrazach z parametrem x (np. w rosnącym ciągu geometrycznym).
items:
  - 'Wypisz dane wyrazy i sprawdź dodatkowe warunki z treści (np. monotoniczność).'
  - 'Zastosuj odpowiedni warunek trzech kolejnych wyrazów ($2b = a + c$ lub $b^2 = a \cdot c$).'
  - 'Rozwiąż otrzymane równanie z niewiadomą $x$.'
  - 'Podstaw wszystkie znalezione wartości $x$ z powrotem do wszystkich trzech wyrazów.'
  - 'Odrzuć wyniki dające wyrazy zerowe (gdy szukamy ciągu geometrycznego o wyrazach niezerowych) lub naruszające warunek monotoniczności.'
```

## Sprawdź się

```quiz
title: Sprawdź się – zadania z ciągami i własności
questions:
  - question: 'Wartość sprzętu komputerowego spada co roku o $12\%$. Przez jaką liczbę należy pomnożyć wartość z danego roku, aby uzyskać wartość po kolejnym roku?'
    options:
      - text: '$0{,}88$'
        correct: true
      - text: '$0{,}12$'
        feedback: 'Liczba $0{,}12$ daje samą kwotę utraty wartości, a nie pozostałą wartość sprzętu! Zostaje $88\%$ wartości, czyli mnożnik $0{,}88$.'
      - text: '$1{,}12$'
        feedback: 'Mnożnik $1{,}12$ oznaczałby wzrost wartości o $12\%$, a w zadaniu wartość spada.'
      - text: '$-0{,}12$'
        feedback: 'Pomnożenie przez liczbę ujemną dałoby ujemną cenę sprzętu.'
    explanation: |
      Utrata $12\%$ oznacza, że z poprzedniej wartości pozostaje $100\% - 12\% = 88\%$. Szukany mnożnik roczny wynosi więc:

      $$
      q = 1 - 0{,}12 = 0{,}88
      $$
  - question: 'Liczby $k$, $2k + 3$, $5k - 2$ są w podanej kolejności trzema kolejnymi wyrazami ciągu arytmetycznego. Ile wynosi $k$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź dla $k = 2$: wyrazy to $2, 7, 8$. Różnice wynoszą $5$ oraz $1$ – nie są równe!'
      - text: '$5$'
        feedback: 'Sprawdź dla $k = 5$: wyrazy to $5, 13, 23$. Różnice wynoszą $8$ oraz $10$ – nie są równe!'
      - text: '$-4$'
        feedback: 'Sprawdź przenoszenie znaków w równaniu $4k + 6 = 6k - 2$: stąd $8 = 2k$, czyli $k = 4$.'
    explanation: |
      Z warunku trzech kolejnych wyrazów ciągu arytmetycznego $2b = a + c$ otrzymujemy:

      $$
      2(2k + 3) = k + (5k - 2)
      $$

      Po uproszczeniu obu stron:

      $$
      4k + 6 = 6k - 2
      $$

      Przenosimy wyrazy z $k$ na jedną stronę, a liczby na drugą:

      $$
      2k = 8
      $$

      $$
      k = 4
      $$

      Wyrazy wynoszą $4, 11, 18$ (różnica $r = 7$).
  - question: 'Dla $x = 0$ wyrażenia $x$, $2x$, $x + 5$ przyjmują wartości $0, 0, 5$. Choć spełniają one równanie $0^2 = 0 \cdot 5$, czy tworzą ciąg geometryczny?'
    options:
      - text: 'Nie, ponieważ nie istnieje iloraz $q$, dla którego $0 \cdot q = 5$.'
        correct: true
      - text: 'Tak, ponieważ każde trzy liczby spełniające $b^2 = a \cdot c$ tworzą ciąg geometryczny.'
        feedback: 'Własność $b^2 = a \cdot c$ gwarantuje ciąg geometryczny tylko dla liczb niezerowych! W ciągu geometrycznym po zerze nie może pojawić się liczba $5$.'
      - text: 'Tak, z ilorazem $q = 0$.'
        feedback: 'Gdyby $q = 0$, trzeci wyraz musiałby wynosić $0 \cdot 0 = 0$, a tutaj wynosi $5$.'
    explanation: 'Warunek $b^2 = a \cdot c$ bywa spełniony przez układy z zerami (np. $0, 0, 5$), które nie są ciągami geometrycznymi – dlatego zawsze podstawiamy znalezione $x$ do wyrazów!'
  - question: 'W pierwszym rzędzie sali stoi $12$ krzeseł, a w każdym kolejnym o $2$ więcej niż w poprzednim. Ile krzeseł stoi łącznie w pierwszych $8$ rzędach?'
    options:
      - text: '$152$'
        correct: true
      - text: '$160$'
        feedback: 'Sprawdź liczbę krzeseł w ósmym rzędzie: po siedmiu krokach (nie ośmiu!) mamy $a_8 = 26$. Wtedy suma $8$ rzędów wynosi $S_8 = 152$.'
      - text: '$26$'
        feedback: 'Liczba $26$ to liczba krzeseł wyłącznie w ósmym rzędzie ($a_8$), a pytanie dotyczy sumy wszystkich $8$ rzędów ($S_8$).'
      - text: '$112$'
        feedback: 'Sprawdź wzór na sumę: średnia w rzędzie to $\frac{12 + 26}{2} = 19$, więc w $8$ rzędach stoi $19 \cdot 8 = 152$ krzesła.'
    explanation: |
      To ciąg arytmetyczny o $a_1 = 12$, $r = 2$ i $n = 8$. Najpierw obliczamy liczbę krzeseł w ósmym rzędzie:

      $$
      a_8 = 12 + 7 \cdot 2 = 26
      $$

      Następnie obliczamy sumę wszystkich $8$ rzędów:

      $$
      S_8 = \frac{12 + 26}{2} \cdot 8 = 19 \cdot 8 = 152
      $$
```

## Podsumowanie

- Dla trzech kolejnych wyrazów $(a, b, c)$ stosuj $2b = a + c$ (ciąg arytmetyczny) albo $b^2 = a \cdot c$ (ciąg geometryczny) – po rozwiązaniu równania **zawsze** podstaw wyniki z powrotem do wyrazów, by sprawdzić monotoniczność i wykluczyć fałszywe układy z zerem.
- W zadaniach mieszanych z podaną sumą trzech wyrazów ciągu arytmetycznego używaj zapisu symetrycznego $b - r$, $b$, $b + r$ – suma $3b$ natychmiast wyznacza środkowy wyraz.
- Stała zmiana o konkretną liczbę (np. o $4$ fotele więcej, o $50\text{ zł}$ mniejsza rata) wskazuje na **ciąg arytmetyczny**, a stała zmiana o pewien procent – na **ciąg geometryczny**.
- Przy wzroście o $p\%$ mnożnik wynosi $q = 1 + \frac{p}{100}$, a przy spadku o $p\%$ mnożnik wynosi $q = 1 - \frac{p}{100}$ (np. spadek o $15\%$ to $q = 0{,}85$, nigdy $0{,}15$!).
- Pilnuj numerowania czasu: jeśli wartość początkowa to $V_0$ (w chwili zakupu, odpowiednik $a_1$), to po $k$ latach mnożysz przez $q$ dokładnie $k$ razy ($V_k = V_0 \cdot q^k$, czyli w ciągu byłby to wyraz $a_{k+1}$).
