---
title: "Ciągi w zadaniach: trzy kolejne wyrazy, monotoniczność i zadania tekstowe"
requirements: ["VI.5", "VI.6", "VI.7"]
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

W finansach, planowaniu przestrzeni i analizie danych ciągi niemal nigdy nie pojawiają się jako gotowa tabela z napisem „$a_1 = 5$, $r = 3$, oblicz $S_{10}$”. Zamiast tego spotykasz konkretny problem: jak zaplanować miejsca na widowni, obliczyć raty pożyczki, oszacować utratę wartości samochodu albo wyznaczyć niewiadomą z warunków na trzy kolejne liczby.

Na tej lekcji nauczysz się rozpoznawać rodzaj ciągu z treści zadania i przekładać opis słowny na poprawne równania. Opanujesz trzy uniwersalne strategie oraz cztery pułapki, których ominięcie chroni przed najczęstszymi błędami na sprawdzianach.

```recap
title: Zanim zaczniesz – przypomnij sobie definicje i wzory ciągów
prompt: Wybierz kartę, aby odświeżyć podstawy ciągów, z których skorzystamy w zadaniach.
tabs:
  - label: Ciąg, wzór ogólny i rekurencyjny
    text: 'Ciąg liczbowy to ponumerowana lista liczb (wyrazów ciągu). Wzór ogólny daje $n$-ty wyraz wprost z numeru $n$, a wzór rekurencyjny podaje przepis na kolejny wyraz z poprzedniego.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-liczbowy-i-wzor-ogolny
    linkLabel: Wróć do ciągów i wzoru ogólnego
  - label: Ciąg arytmetyczny
    text: 'Powstaje przez dodawanie stałej **różnicy ciągu** $r$: $a_n = a_1 + (n - 1)r$. Suma $n$ wyrazów to $S_n = \frac{a_1 + a_n}{2} \cdot n$, a dla trzech kolejnych wyrazów zachodzi $2b = a + c$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-arytmetyczny
    linkLabel: Wróć do ciągu arytmetycznego
  - label: Ciąg geometryczny
    text: 'Powstaje przez mnożenie przez stały **iloraz ciągu** $q$: $a_n = a_1 \cdot q^{n-1}$. Dla trzech kolejnych niezerowych wyrazów zachodzi $b^2 = a \cdot c$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-geometryczny
    linkLabel: Wróć do ciągu geometrycznego
```

## Strategia 1: trzy kolejne wyrazy z parametrem (i pułapka weryfikacji!)

W wielu zadaniach trzy kolejne **wyrazy ciągu** $(a, b, c)$ zależą od **parametru** – czyli nieznanej liczby oznaczonej literą (najczęściej $x$ albo $k$), której wartość trzeba wyznaczyć. Zaczynamy wtedy od jednego z dwóch warunków:

- dla **ciągu arytmetycznego** (stała różnica $r$ między sąsiadami): $2b = a + c$, czyli $b = \frac{a + c}{2}$,
- dla **ciągu geometrycznego** (stały iloraz $q$, wyrazy niezerowe): $b^2 = a \cdot c$.

Samo ułożenie równania jest krótkie, ale warunek $b^2 = a \cdot c$ wymaga ostrożności. Może on bowiem wyprodukować rozwiązania z zerem albo niespełniające warunku **monotoniczności** (czyli kierunku zmian wyrazów: czy ciąg jest rosnący, malejący, stały, czy **niemonotoniczny** – gdy kierunek się zmienia, np. w ciągu **naprzemiennym** ze zmianą znaków).

```callout
kind: uwaga
title: Dwie krytyczne pułapki w warunku b² = a · c
text: |
  **Pułapka 1 (zera w ciągu):** warunek $b^2 = a \cdot c$ gwarantuje ciąg geometryczny o wyrazach niezerowych dopiero wtedy, gdy wszystkie trzy wyrazy są różne od zera ($a \neq 0$, $b \neq 0$, $c \neq 0$). Liczby $0, 0, 5$ spełniają równość $0^2 = 0 \cdot 5$, lecz żaden mnożnik $q$ nie zamieni zera w piątkę.

  **Pułapka 2 (monotoniczność):** równanie kwadratowe daje zwykle dwa rozwiązania $x_1$ i $x_2$. Jedno może tworzyć ciąg rosnący, a drugie malejący albo naprzemienny. **Zawsze podstaw wszystkie znalezione wartości $x$ z powrotem do wszystkich trzech wyrazów.**
```

```derivation
title: 'Przykład rozwiązany: kiedy trzeba odrzucić drugie rozwiązanie?'
intro: 'Liczby $x - 1$, $x + 2$, $3x$ są w podanej kolejności trzema kolejnymi wyrazami **rosnącego** ciągu geometrycznego. Wyznacz $x$ oraz te trzy wyrazy.'
idea: 'Trzy liczby $a, b, c$ są kolejnymi wyrazami ciągu geometrycznego, gdy $b^2 = a \cdot c$: skoro $b = aq$ i $c = aq^2$, to $b^2 = a^2q^2 = a \cdot c$. Ten warunek daje równanie kwadratowe – ale nie pilnuje, czy ciąg rośnie. Dlatego każde rozwiązanie sprawdzamy.'
parts:
  - label: 'Równanie z warunku $b^2 = a \cdot c$'
    task: '(x + 2)^2 = (x - 1) \cdot 3x'
    steps:
      - eq: '(x + 2)^2 = (x - 1) \cdot 3x'
        op: 'Rozwijamy lewą stronę'
        why: 'Wzór skróconego mnożenia: $(x + 2)^2 = x^2 + 2 \cdot 2x + 2^2$ – kwadrat pierwszego, podwojony iloczyn, kwadrat drugiego.'
      - eq: 'x^2 + 4x + 4 = (x - 1) \cdot 3x'
        op: 'Wymnażamy prawą stronę'
        why: 'Rozdzielność mnożenia: każdy wyraz nawiasu mnożymy przez $3x$, czyli $x \cdot 3x = 3x^2$ i $(-1) \cdot 3x = -3x$.'
      - eq: 'x^2 + 4x + 4 = 3x^2 - 3x'
        op: 'Odejmujemy $x^2 + 4x + 4$ od obu stron'
        why: 'Wzór z wyróżnikiem działa dla postaci $ax^2 + bx + c = 0$, więc po jednej stronie musi zostać $0$. Odejmujemy lewą stronę, bo po prawej $x^2$ ma większy współczynnik – przy $x^2$ zostanie dodatnie $2$.'
      - eq: '2x^2 - 7x - 4 = 0'
        op: 'Wyróżnik dla współczynników $2$, $-7$, $-4$'
        why: 'We wzorze $\Delta = b^2 - 4ac$ uważamy na znaki: wyraz wolny jest ujemny, więc $-4 \cdot 2 \cdot (-4) = +32$ (minus razy minus).'
      - eq: '\Delta = (-7)^2 - 4 \cdot 2 \cdot (-4) = 49 + 32 = 81'
        op: 'Pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, gdzie $\sqrt{\Delta} = 9$'
        why: 'Liczba przeciwna do współczynnika $-7$ to $7$, a w mianowniku $2 \cdot 2 = 4$. Znak plus daje pierwszy pierwiastek, znak minus – drugi.'
      - eq: 'x_1 = \frac{7 + 9}{4} = 4'
        op: 'Drugi pierwiastek – ze znakiem minus'
    final: 'x_1 = 4, \quad x_2 = \frac{7 - 9}{4} = -\frac{1}{2}'
  - label: 'Sprawdzenie dla $x_1 = 4$'
    steps:
      - text: 'Wstawiamy $x = 4$ do wyrazów $x - 1$, $x + 2$, $3x$:'
        eq: '4 - 1 = 3, \quad 4 + 2 = 6, \quad 3 \cdot 4 = 12'
        op: 'Każdy wyraz jest dwa razy większy od poprzedniego'
        why: 'Iloraz $q = 2 > 1$ przy dodatnich wyrazach oznacza, że ciąg rośnie – warunek zadania jest spełniony.'
    final: '3,\ 6,\ 12 \quad (q = 2)'
  - label: 'Sprawdzenie dla $x_2 = -\frac{1}{2}$'
    steps:
      - text: 'Wstawiamy $x = -\frac{1}{2}$ do tych samych wyrazów:'
        eq: '-\frac{1}{2} - 1 = -\frac{3}{2}, \quad -\frac{1}{2} + 2 = \frac{3}{2}, \quad 3 \cdot \left(-\frac{1}{2}\right) = -\frac{3}{2}'
        op: 'Iloraz kolejnych wyrazów wynosi $-1$'
        why: 'Mnożenie przez liczbę ujemną zmienia znak przy każdym kroku – wyrazy skaczą: ujemny, dodatni, ujemny. Taki ciąg nie jest rosnący.'
    final: '-\frac{3}{2},\ \frac{3}{2},\ -\frac{3}{2} \quad (q = -1)'
result: 'Dla $x_2 = -\frac{1}{2}$ ciąg jest **naprzemienny** (niemonotoniczny), więc to rozwiązanie odrzucamy. Jedynym rozwiązaniem spełniającym warunki zadania jest **$x = 4$**, a szukane wyrazy to **$3, 6, 12$**.'
```

## Strategia 2: zadania mieszane (arytmetyczny zmienia się w geometryczny)

To absolutny klasyk egzaminacyjny: masz trzy liczby tworzące ciąg arytmetyczny, znasz ich sumę, a po drobnej modyfikacji stają się ciągiem geometrycznym. Zamiast wprowadzać trzy niewiadome $a, b, c$ albo niewygodne $a_1, a_1 + r, a_1 + 2r$, użyj **sprytnego zapisu symetrycznego**:

$$
b - r,\qquad b,\qquad b + r
$$

Dlaczego ten zapis jest taki potężny? Bo kiedy dodasz wszystkie trzy liczby, różnice $-r$ i $+r$ znoszą się błyskawicznie i od razu dostajesz środkowy wyraz $b$!

Prześledźmy to na konkretnym zadaniu: *Trzy liczby, których suma wynosi $15$, tworzą ciąg arytmetyczny. Jeżeli od pierwszej odejmiemy $1$, od drugiej odejmiemy $1$, a do trzeciej dodamy $1$, otrzymamy trzy kolejne wyrazy ciągu geometrycznego. Wyznacz te liczby.*

```derivation
title: 'Przykład: ciąg arytmetyczny, który staje się geometryczny'
intro: 'Oznaczamy szukane trzy liczby ciągu arytmetycznego symetrycznie jako $b - r$, $b$ oraz $b + r$. Ich suma wynosi $15$, a po zmianach ($-1$, $-1$, $+1$) tworzą ciąg geometryczny.'
idea: 'W zapisie symetrycznym suma od razu daje środkowy wyraz $b$, bo $-r$ i $+r$ się znoszą. Potem warunek ciągu geometrycznego $b^2 = a \cdot c$ (kwadrat środkowego wyrazu równa się iloczynowi skrajnych) daje równanie kwadratowe z jedną niewiadomą $r$.'
parts:
  - label: 'Środkowy wyraz $b$ z sumy'
    task: '(b - r) + b + (b + r) = 15'
    steps:
      - eq: '(b - r) + b + (b + r) = 15'
        op: 'Redukujemy $-r$ oraz $+r$'
        why: 'Właśnie dlatego wybraliśmy zapis symetryczny: $-r + r = 0$, więc w sumie zostają trzy razy $b$ i tylko jedna niewiadoma.'
      - eq: '3b = 15'
        op: 'Dzielimy obie strony przez $3$'
    final: 'b = 5'
  - label: 'Różnica $r$ z warunku ciągu geometrycznego'
    task: '4^2 = (4 - r)(6 + r)'
    idea: 'Liczby $5 - r$, $5$, $5 + r$ po zmianach to $(5 - r) - 1 = 4 - r$, $5 - 1 = 4$ i $(5 + r) + 1 = 6 + r$. Tworzą ciąg geometryczny, więc kwadrat środkowej równa się iloczynowi skrajnych.'
    steps:
      - eq: '4^2 = (4 - r)(6 + r)'
        op: 'Wymnażamy nawiasy po prawej'
        why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $4 \cdot 6 + 4 \cdot r - r \cdot 6 - r \cdot r$.'
      - eq: '16 = 24 + 4r - 6r - r^2'
        op: 'Redukujemy $4r - 6r = -2r$'
      - eq: '16 = 24 - 2r - r^2'
        op: 'Przenosimy wszystkie wyrazy na lewą stronę'
        why: 'Dodajemy $r^2 + 2r - 24$ do obu stron: po prawej zostaje $0$, a przy $r^2$ – dodatni współczynnik, z którym wygodniej liczyć.'
      - eq: 'r^2 + 2r - 8 = 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Skoro $(r + p)(r + s) = r^2 + (p + s)r + ps$, szukamy dwóch liczb o iloczynie $-8$ i sumie $2$: to $4$ oraz $-2$ (można też policzyć $\Delta = 36$).'
      - eq: '(r + 4)(r - 2) = 0'
        op: 'Iloczyn jest zerem, gdy któryś czynnik jest zerem'
        why: 'Jeśli żaden czynnik nie byłby zerem, iloczyn też nie byłby zerem. Stąd $r + 4 = 0$ albo $r - 2 = 0$.'
    final: 'r_1 = 2, \quad r_2 = -4'
result: 'Sprawdzamy obie wartości. Dla $r = 2$: ciąg arytmetyczny to $3, 5, 7$ (po zmianach $2, 4, 8$, iloraz $q = 2$). Dla $r = -4$: ciąg arytmetyczny to $9, 5, 1$ (po zmianach $8, 4, 2$, iloraz $q = \frac{1}{2}$). W zadaniu nie narzucono monotoniczności, a wyrazy są niezerowe, więc warunki spełniają **obie trójki liczb**: **$3, 5, 7$** oraz **$9, 5, 1$** (zapis symetryczny $b - r, b, b + r$ skrócił obliczenia o połowę!).'
```

## Strategia 3: słownik tłumaczący zadania tekstowe na język ciągów

Skąd wiadomo, czy zadanie z życia opisuje ciąg arytmetyczny, czy geometryczny? Wystarczy sprawdzić rodzaj zmiany między kolejnymi etapami. Stała zmiana o konkretną liczbę (np. o $4$ fotele albo o $50\text{ zł}$ w **ratach malejących**, gdzie każda kolejna rata jest niższa o stałą kwotę) daje **ciąg arytmetyczny**, a łączna wartość to **suma $n$ początkowych wyrazów $S_n$**.

Stała zmiana o pewien procent daje **ciąg geometryczny**: wzrost o $p\%$ to mnożenie przez $q = 1 + \frac{p}{100}$, a spadek o $p\%$ to mnożenie przez $q = 1 - \frac{p}{100}$ (zostaje $100\% - p\%$ wartości). Wartość początkową w chwili zakupu wygodnie oznaczać jako $V_0$ – wtedy po $k$ latach mamy po prostu $V_k = V_0 \cdot q^k$.

| Sytuacja w zadaniu | Słowo-klucz | Ukryty model matematyczny |
|---|---|---|
| Rzędy foteli w amfiteatrze, stos cegieł | „w każdym kolejnym rzędzie o $4$ więcej” | **Ciąg arytmetyczny** ($r = +4$); łączna liczba miejsc to suma $S_n$. |
| Spłata długu w malejących ratach | „każda kolejna rata jest o $50\text{ zł}$ mniejsza” | **Ciąg arytmetyczny** ($r = -50$); całkowity dług to suma $S_n$. |
| Wzrost populacji, podwyżki procentowe | „rośnie każdego roku o $12\%$” | **Ciąg geometryczny** o ilorazie $q = 1{,}12$ (czyli $1 + 0{,}12$). |
| Spadek wartości samochodu, rozpad | „traci każdego roku $15\%$ wartości” | **Ciąg geometryczny** o ilorazie $q = 0{,}85$ (czyli $1 - 0{,}15$). |

Porównaj oba modele na żywo w scenie poniżej – zwróć uwagę na numerację lat przy samochodzie (start w roku $0$).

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
idea: 'Liczby foteli w kolejnych rzędach tworzą ciąg arytmetyczny: $a_1 = 20$, $r = 4$, $n = 15$ – każdy rząd to poprzedni plus ten sam krok.'
parts:
  - label: 'a) Ostatni, 15. rząd'
    task: 'a_{15} = a_1 + (15 - 1) \cdot r'
    idea: 'Wzór $a_n = a_1 + (n - 1)r$ mówi: od pierwszego rzędu do $n$-tego robimy $n - 1$ kroków po $r$.'
    steps:
      - eq: 'a_{15} = 20 + (15 - 1) \cdot 4'
        op: 'Mnożymy: $14 \cdot 4 = 56$'
        why: 'Między 1. a 15. rzędem jest $14$ kroków, a nie $15$ – tak jak między 1. a 2. rzędem jest jeden krok.'
      - eq: 'a_{15} = 20 + 56'
    final: 'a_{15} = 76\text{ foteli}'
  - label: 'b) Cały amfiteatr'
    task: 'S_{15} = \frac{a_1 + a_{15}}{2} \cdot 15'
    idea: 'Znamy pierwszy i ostatni wyraz, więc korzystamy z $S_n = \frac{a_1 + a_n}{2} \cdot n$: średnia liczba foteli w rzędzie razy liczba rzędów.'
    steps:
      - eq: 'S_{15} = \frac{20 + 76}{2} \cdot 15'
        op: 'Średnia: $\frac{96}{2} = 48$'
        why: 'Rzędy łączymy w pary: pierwszy z ostatnim, drugi z przedostatnim… Każda para ma tyle samo foteli ($20 + 76 = 96$), więc średnio na rząd przypada połowa tej liczby.'
      - eq: 'S_{15} = 48 \cdot 15'
    final: 'S_{15} = 720\text{ miejsc}'
result: 'W 15. rzędzie stoi **$76$ foteli**, a w całym amfiteatrze mieści się **$720$ miejsc**.'
```

### Przykład 2: spadek wartości auta i najgroźniejsza pułapka indeksowania!

Nowy samochód kosztuje $80\,000\text{ zł}$. Zakładamy, że każdego roku traci $15\%$ swojej wartości z roku poprzedniego. Ile będzie wart po $3$ latach?

```callout
kind: uwaga
title: 'Dwie pułapki naraz: mnożnik 0,85 i numerowanie wyrazów (a₄ zamiast a₃!)'
text: |
  **Pułapka 1 (mnożnik):** jeśli coś traci $15\%$ wartości, to zostaje $100\% - 15\% = 85\%$ tej wartości. Iloraz ciągu wynosi więc $q = 0{,}85$, a nie $0{,}15$ (mnożenie przez $0{,}15$ oznaczałoby stratę aż $85\%$ w jeden rok).

  **Pułapka 2 (indeksowanie):** jeśli $a_1 = 80\,000\text{ zł}$ to cena w dniu zakupu, to po $1.$ roku mamy $a_2$, po $2.$ roku $a_3$, a po $3$ latach dopiero czwarty wyraz $a_4 = a_1 \cdot q^3$. Aby uniknąć pomyłki o rok, oznacz cenę startową symbolem $V_0$ – wtedy po $k$ latach jest $V_k = V_0 \cdot q^k$.
```

```derivation
title: 'Przykład 2: Wartość samochodu po 3 latach (wzorem i rok po roku)'
intro: 'Cena początkowa wynosi $V_0 = 80\,000\text{ zł}$, a roczny mnożnik przy spadku o $15\%$ wynosi $q = 0{,}85$.'
idea: 'Spadek o $15\%$ oznacza, że zostaje $85\%$ wartości – co roku mnożymy przez $q = 0{,}85$. Każdy kolejny spadek liczy się od wartości już obniżonej, więc wartości tworzą ciąg geometryczny.'
parts:
  - label: 'Wzorem $V_3 = V_0 \cdot q^3$'
    task: 'V_3 = V_0 \cdot q^3'
    steps:
      - eq: 'V_3 = 80\,000 \cdot (0{,}85)^3'
        op: 'Liczymy $(0{,}85)^3 = 0{,}614125$'
        why: 'Przez $3$ pełne lata cena mnoży się przez $0{,}85$ trzy razy – stąd wykładnik $3$. Liczymy od ceny w dniu zakupu, $V_0$.'
      - eq: 'V_3 = 80\,000 \cdot 0{,}614125'
    final: 'V_3 = 49\,130\text{ zł}'
  - label: 'Rok po roku'
    idea: 'Ten sam mechanizm krok po kroku. Wartość po 1. roku to $V_1$ – w zapisie $a_n$ byłby to dopiero $a_2$.'
    steps:
      - eq: 'V_1 = 80\,000 \cdot 0{,}85 = 68\,000\text{ zł}'
        op: 'Drugi rok – liczymy od $68\,000\text{ zł}$'
        why: 'W drugim roku auto traci $15\%$ z $68\,000\text{ zł}$, a nie z $80\,000\text{ zł}$ – dlatego strata jest mniejsza niż w pierwszym roku.'
      - eq: 'V_2 = 68\,000 \cdot 0{,}85 = 57\,800\text{ zł}'
        op: 'Trzeci rok – od $57\,800\text{ zł}$'
    final: 'V_3 = 57\,800 \cdot 0{,}85 = 49\,130\text{ zł}'
result: 'Po $3$ latach samochód będzie wart **$49\,130\text{ zł}$**.'
```

Zauważ ważną intuicję: trzy kolejne spadki po $15\%$ **nie dają** łącznego spadku o $3 \cdot 15\% = 45\%$ (wtedy zostałoby $44\,000\text{ zł}$), tylko mniejszy spadek o ok. $38{,}6\%$, ponieważ w każdym kolejnym roku te $15\%$ liczy się od coraz mniejszej kwoty!

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Parametr w ciągu arytmetycznym'
prompt: 'Liczby $2x - 1$, $x + 5$, $3x + 2$ są w podanej kolejności trzema kolejnymi wyrazami ciągu arytmetycznego. Wyznacz $x$ oraz różnicę $r$ tego ciągu.'
hint: 'Zastosuj zależność $2b = a + c$ dla $a = 2x - 1$, $b = x + 5$ i $c = 3x + 2$.'
parts:
  - label: 'a) Parametr $x$'
    task: '2(x + 5) = (2x - 1) + (3x + 2)'
    idea: 'W ciągu arytmetycznym od $a$ do $b$ i od $b$ do $c$ jest ten sam krok $r$, więc środkowy wyraz jest średnią skrajnych: $b = \frac{a + c}{2}$, czyli $2b = a + c$.'
    steps:
      - eq: '2(x + 5) = (2x - 1) + (3x + 2)'
        op: 'Opuszczamy nawiasy i redukujemy'
        why: 'Po lewej rozdzielność mnożenia: $2 \cdot x + 2 \cdot 5$. Po prawej dodajemy osobno wyrazy z $x$ ($2x + 3x$) i osobno liczby ($-1 + 2$).'
      - eq: '2x + 10 = 5x + 1'
        op: 'Odejmujemy $2x$ od obu stron'
        why: 'Wyrazy z $x$ zbieramy po prawej, bo tam jest ich więcej – unikamy ujemnego współczynnika.'
      - eq: '10 = 3x + 1'
        op: 'Odejmujemy $1$ od obu stron'
      - eq: '9 = 3x'
        op: 'Dzielimy obie strony przez $3$'
    final: 'x = 3'
  - label: 'b) Różnica $r$'
    idea: 'Różnica to krok między kolejnymi wyrazami – liczymy ją z konkretnych liczb.'
    steps:
      - text: 'Dla $x = 3$ wyrazy to $2 \cdot 3 - 1 = 5$, $3 + 5 = 8$ oraz $3 \cdot 3 + 2 = 11$:'
        eq: 'r = 8 - 5'
        note: 'Sprawdzenie trzeciego wyrazu: $8 + 3 = 11$. Zgadza się!'
    final: 'r = 3'
result: 'Szukany parametr wynosi **$x = 3$**, wyrazy ciągu to $5, 8, 11$, a różnica wynosi **$r = 3$**.'
```

```reveal
title: 'Zadanie 2: Spłata pożyczki w ratach malejących'
prompt: 'Bezprocentową pożyczkę w wysokości $4500\text{ zł}$ trzeba spłacić w $10$ comiesięcznych ratach tak, aby każda kolejna rata była o $50\text{ zł}$ mniejsza od poprzedniej. Oblicz wysokość pierwszej oraz ostatniej raty.'
hint: 'Raty tworzą ciąg arytmetyczny o $n = 10$, $r = -50$ i znanej sumie $S_{10} = 4500$. Użyj wzoru $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$.'
idea: 'Raty tworzą ciąg arytmetyczny: $n = 10$, $r = -50$ (każda rata o $50\text{ zł}$ mniejsza), suma $S_{10} = 4500$.'
parts:
  - label: 'Pierwsza rata $a_1$'
    task: '\frac{2a_1 + 9 \cdot (-50)}{2} \cdot 10 = 4500'
    idea: 'Znamy sumę i różnicę, więc korzystamy z $S_n = \frac{2a_1 + (n - 1)r}{2} \cdot n$ – jedyną niewiadomą jest $a_1$.'
    steps:
      - eq: '\frac{2a_1 + 9 \cdot (-50)}{2} \cdot 10 = 4500'
        op: 'Skracamy $\frac{10}{2} = 5$ i mnożymy $9 \cdot (-50) = -450$'
        why: 'Podzielić przez $2$ i pomnożyć przez $10$ to to samo, co pomnożyć przez $5$ – mianownik znika.'
      - eq: '(2a_1 - 450) \cdot 5 = 4500'
        op: 'Dzielimy obie strony przez $5$'
        why: 'Dzielenie przez $5$ od razu usuwa mnożenie całego nawiasu – szybciej niż wymnażanie.'
      - eq: '2a_1 - 450 = 900'
        op: 'Dodajemy $450$ do obu stron'
      - eq: '2a_1 = 1350'
        op: 'Dzielimy obie strony przez $2$'
    final: 'a_1 = 675\text{ zł}'
  - label: 'Ostatnia rata $a_{10}$'
    task: 'a_{10} = a_1 + 9r'
    idea: 'Od pierwszej do dziesiątej raty jest $9$ kroków po $-50\text{ zł}$, zgodnie ze wzorem $a_n = a_1 + (n - 1)r$.'
    steps:
      - eq: 'a_{10} = 675 + 9 \cdot (-50)'
        op: 'Mnożymy: $9 \cdot (-50) = -450$'
      - eq: 'a_{10} = 675 - 450'
    final: 'a_{10} = 225\text{ zł}'
result: 'Pierwsza rata wynosi **$675\text{ zł}$**, a ostatnia (dziesiąta) rata wynosi **$225\text{ zł}$**. Szybkie sprawdzenie sumy: $\frac{675 + 225}{2} \cdot 10 = 450 \cdot 10 = 4500\text{ zł}$.'
```

```reveal
title: 'Zadanie 3: Rower elektryczny i spadek wartości o 20%'
prompt: 'Cena nowego roweru elektrycznego wynosi $10\,000\text{ zł}$. Zakładamy, że każdego roku jego wartość spada o $20\%$. Ile będzie wart ten rower dokładnie po $3$ latach?'
hint: 'Ustal właściwy mnożnik roczny ($100\% - 20\% = 80\%$, czyli $q = 0{,}8$) i pomnóż cenę początkową przez $q^3$ (to $3$ pełne spadki po roku).'
idea: 'Spadek o $20\%$ oznacza, że co roku zostaje $80\%$ wartości z roku poprzedniego, czyli mnożymy przez $q = 0{,}8$. Po $3$ latach – trzy takie mnożenia: $V_3 = V_0 \cdot q^3$.'
steps:
  - text: 'Skoro rower traci $20\%$ wartości, zostaje $80\%$:'
    eq: 'q = 1 - 0{,}20 = 0{,}8'
    op: 'Wartość po $3$ latach: $V_3 = V_0 \cdot q^3$'
    why: 'Cena w dniu zakupu to $V_0 = 10\,000\text{ zł}$. Każdy rok to jedno mnożenie przez $q$, więc po $3$ latach wykładnik wynosi $3$ (w zapisie $a_n$ to $a_4 = a_1 \cdot q^3$).'
  - eq: 'V_3 = 10\,000 \cdot (0{,}8)^3'
    op: 'Liczymy $(0{,}8)^3 = 0{,}512$'
    why: '$0{,}8 = \frac{8}{10}$, więc $(0{,}8)^3 = \frac{8^3}{10^3} = \frac{512}{1000}$ – przecinek przesuwa się o trzy miejsca w lewo.'
  - eq: 'V_3 = 10\,000 \cdot 0{,}512'
final: 'V_3 = 5\,120\text{ zł}'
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
