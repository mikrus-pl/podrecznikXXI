---
title: 'Ciągi określone rekurencyjnie, ciąg jako funkcja i badanie monotoniczności'
requirements: ["I.3", "III.1"]
minutes: 45
status: szkic
goals:
  - zdefiniujesz ciąg liczbowy jako funkcję o dziedzinie będącej zbiorem liczb naturalnych dodatnich i poprawnie zinterpretujesz jego dyskretny wykres,
  - obliczysz początkowe wyrazy ciągów określonych rekurencyjnie (jednego oraz dwóch poprzednich wyrazów), pilnując roli indeksu $n$,
  - zbadasz monotoniczność ciągu metodą różnicy $a_{n+1} - a_n$ oraz metodą ilorazu $\frac{a_{n+1}}{a_n}$ dla ciągów o wyrazach dodatnich,
  - udowodnisz niemonotoniczność ciągu, wykazując zmianę znaku różnicy kolejnych wyrazów.
keywords: [ciąg jako funkcja, ciąg rekurencyjny, warunek początkowy, ciąg Fibonacciego, badanie monotoniczności ciągu, metoda różnicy, metoda ilorazu, ciąg rosnący, ciąg malejący, ciąg niemonotoniczny]
---

## Jak opisać stan konta po każdym miesiącu bez zgadywania wzoru ogólnego?

Załóżmy, że zakładasz konto oszczędnościowe i wpłacasz na start $1000\text{ zł}$. Na końcu każdego miesiąca bank dopisuje $1\%$ odsetek (czyli mnoży dotychczasową kwotę przez $1{,}01$), a Ty natychmiast dorzucasz ze swojej kieszeni dodatkowe $200\text{ zł}$. Ile pieniędzy znajduje się na koncie na początku pierwszych trzech miesięcy?

- W miesiącu pierwszym masz kwotę początkową $a_1 = 1000\text{ zł}$.
- W miesiącu drugim bank nalicza odsetki od $a_1$, a Ty dopłacasz $200\text{ zł}$: obliczamy $1{,}01 \cdot 1000 + 200$, więc otrzymujemy $a_2 = 1210\text{ zł}$.
- W miesiącu trzecim ta sama operacja działa na nowym stanie konta $a_2$: obliczamy $1{,}01 \cdot 1210 + 200$, więc otrzymujemy $a_3 = 1422{,}10\text{ zł}$.

Spróbuj teraz od ręki zapisać **wzór ogólny**, który z samego numeru miesiąca $n$ podaje kwotę $a_n$ po 36 miesiącach – wcale nie jest to proste na pierwszy rzut oka! Natomiast **przepis krok po kroku** mieści się w jednym krystalicznie prostym zdaniu: „weź stan z poprzedniego miesiąca, pomnóż przez $1{,}01$ i dodaj $200$”, czyli $a_{n+1} = 1{,}01 \cdot a_n + 200$ wraz z wartością startową $a_1 = 1000$. Taki sposób zadawania ciągu nazywamy **rekurencją**.

Na poziomie podstawowym traktowaliśmy ciągi głównie jako uporządkowane listy liczb (arytmetyczne i geometryczne). Na poziomie rozszerzonym robimy dwa fundamentalne kroki naprzód: po pierwsze, ujmujemy ciąg formalnie jako **funkcję** o dziedzinie naturalnej i uczymy się czytać przepisy rekurencyjne; po drugie, zamiast zgadywać monotoniczność z pierwszych trzech wyrazów, uczymy się **udowadniać** ją algebraicznie dla każdego $n \in \mathbb{N}_+$.

```recap
title: Zanim zaczniesz – przypomnij sobie ciągi i funkcje z poziomu podstawowego
prompt: Wybierz kartę, aby odświeżyć podstawowe pojęcia, na których zbudujemy dzisiejszą teorię.
tabs:
  - label: Ciąg i wzór ogólny
    text: 'Wzór ogólny podaje wartość $n$-tego wyrazu ciągu bezpośrednio na podstawie jego numeru $n$: na przykład dla ciągu $a_n = 3n - 2$ wyraz dziesiąty obliczamy przez podstawienie $3 \cdot 10 - 2$, skąd $a_{10} = 28$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/ciag-liczbowy-i-wzor-ogolny
    linkLabel: Wróć do ciągów i wzoru ogólnego
  - label: Funkcja, dziedzina i wykres
    text: 'Funkcja przyporządkowuje każdemu argumentowi z dziedziny dokładnie jedną wartość. Wykres funkcji składa się ze wszystkich punktów postaci $(x, f(x))$, gdzie argument $x$ należy wyłącznie do jej dziedziny.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i wykresu
  - label: Monotoniczność ciągów z podstawy
    text: 'Ciąg arytmetyczny o różnicy $r$ jest rosnący dla $r > 0$, malejący dla $r < 0$ i stały dla $r = 0$. Ciąg jest rosnący, gdy każdy kolejny wyraz jest większy od poprzedniego.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/zadania-z-ciagami-i-wlasnosci
    linkLabel: Wróć do własności ciągów
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Dziś połączymy pojęcie funkcji z pojęciem ciągu, poznamy rekurencję (która uogólnia ciągi arytmetyczne i geometryczne) oraz opanujemy ogólne algebraiczne dowody monotoniczności dla dowolnych wzorów.'
```

## Ciąg jako funkcja o dziedzinie naturalnej

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Ciąg aₙ = 2n − 3 i funkcja f(x) = 2x − 3'
caption: 'Każdy wyraz to osobny punkt nad numerem n = 1, 2, 3, … Kliknij punkt albo przesuń suwak n, żeby zobaczyć rachunek. Przełącznik dorysowuje funkcję o tym samym wzorze.'
height: 440
params: { tryb: ciagi, rodzaj: wzor, wzor: liniowy, ile: 6 }
controls:
  - { id: n, label: 'Numer wyrazu n', type: slider, min: 1, max: 6, step: 1, value: 1 }
  - { id: funkcja, label: 'Pokaż funkcję f(x) = 2x − 3', type: toggle, value: false }
steps:
  - title: Ten sam wzór, osobne punkty
    text: 'Ciąg $a_n = 2n - 3$ to punkty $(1, -1)$, $(2, 1)$, $(3, 3)$, … – każdy stoi nad swoim numerem $n$, a między nimi nie ma nic.'
    focus: wyrazy
    state: { n: 0, funkcja: false }
  - title: Wyraz to wartość funkcji
    text: 'Wyraz $a_4$ liczymy jak wartość funkcji dla argumentu $4$: $a_4 = 2 \cdot 4 - 3 = 5$. Indeks $n$ gra rolę argumentu.'
    focus: wyraz
    state: { n: 4, funkcja: false }
  - title: Funkcja ma pełną prostą
    text: 'Przerywana prosta to $f(x) = 2x - 3$ dla wszystkich $x \in \mathbb{R}$ – ma też wartość $f(1{,}5) = 0$. Ciąg bierze z niej tylko punkty nad $n = 1, 2, 3, \dots$, więc wyrazu $a_{1{,}5}$ nie ma.'
    focus: funkcja
    state: { n: 0, funkcja: true }
  - title: Twoja kolej
    text: 'Przesuwaj suwak $n$ i sprawdzaj rachunek u góry. Gdzie na przerywanej prostej leżą punkty, których ciąg nie zawiera?'
    state: { n: 6, funkcja: true }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Odosobnione punkty $(n, a_n)$ – dziedziną ciągu jest $\mathbb{N}_+$.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij punkt albo przesuń suwak $n$ – u góry pojawi się rachunek ze wzoru.'
  - id: funkcja
    name: 'Funkcja f(x) = 2x − 3'
    text: 'Ten sam wzór, ale dziedziną są wszystkie liczby rzeczywiste, więc wykres jest ciągłą prostą.'
```

Porównaj dwa z pozoru identyczne wzory:
1. funkcja liniowa $f(x) = 2x - 3$ określona dla każdej liczby rzeczywistej $x \in \mathbb{R}$,
2. ciąg liczbowy $a_n = 2n - 3$ określony dla każdej liczby naturalnej dodatniej $n \in \mathbb{N}_+$ (gdzie $\mathbb{N}_+ = \{1, 2, 3, 4, \dots\}$).

Dla funkcji $f$ możesz zapytać o wartość $f(1{,}5) = 0$ albo $f(\sqrt{2}) = 2\sqrt{2} - 3$, a jej wykresem jest ciągła prosta. Dla ciągu $(a_n)$ pytanie o wyraz o numerze $1{,}5$ albo $\sqrt{2}$ nie ma sensu – numer wyrazu (zwany **indeksem**) może być wyłącznie liczbą naturalną dodatnią! Wartość funkcji $a$ dla argumentu $n$ zapisujemy tradycyjnie z indeksem dolnym jako $a_n$ zamiast $a(n)$.

Wykresem ciągu $a_n = 2n - 3$ jest więc zbiór **odosobnionych punktów** w układzie współrzędnych: $(1, -1)$, $(2, 1)$, $(3, 3)$, $(4, 5)$ i tak dalej.

```callout
kind: definicja
title: Ciąg liczbowy jako funkcja
text: |
  - **Ciągiem nieskończonym** nazywamy funkcję określoną na zbiorze wszystkich liczb naturalnych dodatnich $\mathbb{N}_+ = \{1, 2, 3, \dots\}$ o wartościach w zbiorze liczb rzeczywistych $\mathbb{R}$:

  $$
  a \colon \mathbb{N}_+ \to \mathbb{R}
  $$

  - **Ciągiem skończonym** o długości $k$ (gdzie $k \in \mathbb{N}_+$) nazywamy funkcję określoną na skończonym podzbiorze początkowym $\{1, 2, \dots, k\} \subset \mathbb{N}_+$.
  - Argument $n$ nazywamy **numerem (indeksem)** wyrazu, wartość $a_n$ nazywamy **$n$-tym wyrazem ciągu**, a cały ciąg oznaczamy symbolem $(a_n)$ lub $(a_n)_{n=1}^{\infty}$.
```

```callout
kind: uwaga
title: Nie łącz punktów na wykresie ciągu
text: |
  Szkicując wykres ciągu liczbowego, zaznaczaj wyłącznie oddzielne kropki $(1, a_1), (2, a_2), (3, a_3), \dots$ i **nigdy nie łącz ich linią ciągłą**. Narysowanie linii między punktami $(1, -1)$ i $(2, 1)$ sugerowałoby, że do dziedziny ciągu należy argument $1{,}5$, co jest nieprawdą.
```

## Ciągi określone rekurencyjnie: warunek początkowy i przepis przejścia

Wróćmy do rekurencji. Słowo *rekurencja* pochodzi od łacińskiego *recurrere* („cofać się”): aby obliczyć nowy wyraz ciągu, cofamy się do jednego lub kilku wyrazów już obliczonych wcześniej.

Przepis $a_{n+1} = f(a_n)$ można zobaczyć na wykresie: prosta $y = f(x)$ zamienia wyraz w następny, a przekątna $y = x$ odkłada wynik z powrotem na oś.

```scene
model: matematyka/ciag-rekurencyjny-pajeczyna
title: 'Schodki przepisu aₙ₊₁ = 2aₙ + 1'
caption: 'Wykres pajęczynowy: od a₁ w górę do prostej, w bok do przekątnej, znów w górę… Przycisk „Następny wyraz” (albo suwak kroków) dokłada kolejny wyraz, biały punkt a₁ można przeciągać po osi x. Pod wykresem te same wyrazy na osi liczbowej.'
height: 470
markers: false
params: { p: 2, d: 1, xmin: -6, xmax: 8 }
controls:
  - { id: a1, label: 'Wyraz początkowy a₁', type: slider, min: -5, max: 6, step: 1, value: 0 }
  - { id: krok, label: 'Ile kroków przepisu', type: slider, min: 0, max: 8, step: 1, value: 0 }
steps:
  - title: Przepis jako wykres
    text: 'Niebieska prosta to $y = 2x + 1$: dla dowolnego wyrazu podaje następny. Przerywana przekątna $y = x$ przenosi wynik z powrotem na oś poziomą.'
    focus: wykres-f
    state: { a1: 0, krok: 0 }
  - title: Pierwszy schodek
    text: 'Z $a_1 = 0$ idziemy w górę do prostej: $a_2 = 2 \cdot 0 + 1 = 1$. W bok do przekątnej – i $a_2$ ląduje na osi jako nowy punkt startu.'
    state: { a1: 0, krok: 1 }
  - title: Schodki w górę
    text: 'Dalej $a_3 = 3$, $a_4 = 7$ – każdy schodek jest dwa razy wyższy od poprzedniego. Na osi pod wykresem wyrazy skaczą w prawo: ciąg rośnie.'
    focus: schodki
    state: { a1: 0, krok: 3 }
  - title: Ten sam przepis, inny start
    text: 'Dla $a_1 = -1$ schodki stoją w miejscu, bo $2 \cdot (-1) + 1 = -1$. To przecięcie prostej z przekątną – **punkt stały** $g = -1$.'
    focus: punkt-staly
    state: { a1: -1, krok: 3 }
  - title: Start poniżej punktu stałego
    text: 'Dla $a_1 = -2$ dostajemy $-3$, $-5$, $-9$ – schodki uciekają w dół. Odległość od $g = -1$ podwaja się w każdym kroku, bo $a_{n+1} + 1 = 2(a_n + 1)$.'
    state: { a1: -2, krok: 3 }
  - title: Twoja kolej
    text: 'Przeciągnij $a_1$ albo ustaw suwak i klikaj „Następny wyraz”. Przewidź, w którą stronę pójdą schodki dla $a_1 = 2$, a w którą dla $a_1 = -4$.'
    state: { a1: 2, krok: 0 }
parts:
  - id: wykres-f
    name: 'Przepis y = 2x + 1'
    text: 'Zamienia wyraz $a_n$ (na osi poziomej) w następny wyraz $a_{n+1}$ (wysokość punktu).'
  - id: przekatna
    name: Przekątna y = x
    text: 'Przenosi wysokość $a_{n+1}$ z powrotem na oś poziomą, żeby przepis mógł zadziałać znowu.'
  - id: schodki
    name: Schodki
    text: 'Pionowo – liczymy następny wyraz, poziomo – odkładamy go na oś. Kolejne narożniki na przekątnej to $a_2, a_3, \dots$'
  - id: punkt-staly
    name: Punkt stały g
    text: 'Tu $f(g) = g$: start w $g$ daje ciąg stały. Dla tego przepisu $g = 2g + 1$, czyli $g = -1$.'
  - id: os
    name: Wyrazy na osi
    text: 'Te same wyrazy na jednej osi: skoki w prawo – ciąg rośnie, w lewo – maleje.'
  - id: przycisk
    name: Następny wyraz
    text: 'Dokłada jeden krok przepisu; na końcu zaczyna od nowa.'
```

Sprawdźmy na prostym eksperymencie, dlaczego sam wzór przejścia **nie wystarcza**, aby jednoznacznie określić ciąg. Rozważ samą regułę $a_{n+1} = 2a_n + 1$ bez podanej wartości początkowej $a_1$:
- jeśli wystartujesz od $a_1 = 0$, otrzymasz ciąg: $0,\; 1,\; 3,\; 7,\; 15,\; \dots$ (wyrazy szybko rosną);
- jeśli wystartujesz od $a_1 = -1$, otrzymasz $2 \cdot (-1) + 1$, czyli ponownie $a_2 = -1$, następnie $a_3 = -1$ i dalej same liczby $-1$ (ciąg stały);
- jeśli wystartujesz od $a_1 = -2$, otrzymasz ciąg: $-2,\; -3,\; -5,\; -9,\; \dots$ (wyrazy szybko maleją).

Jedna reguła przejścia generuje nieskończenie wiele różnych ciągów! Dlatego poprawna definicja rekurencyjna składa się **zawsze z dwóch obowiązkowych części**:
1. **warunku początkowego** (jednego wyrazu $a_1$, gdy przepis odwołuje się o jeden krok wstecz, albo dwóch wyrazów $a_1, a_2$, gdy przepis korzysta z dwóch poprzednich wyrazów – jak w słynnym **ciągu Fibonacciego** $F_1 = 1$, $F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$),
2. **wzoru rekurencyjnego**, który określa kolejny wyraz za pomocą wyrazów poprzednich dla każdego $n \ge 1$.

Zauważ, że znane Ci z poziomu podstawowego ciągi specjalne są najprostszymi przykładami rekurencji: ciąg arytmetyczny o różnicy $r$ spełnia warunek $a_{n+1} = a_n + r$, a ciąg geometryczny o ilorazie $q$ spełnia warunek $a_{n+1} = q \cdot a_n$.

```callout
kind: definicja
title: Rekurencyjne określanie ciągu
text: |
  Ciąg $(a_n)$ jest określony **rekurencyjnie**, gdy podane są:
  1. wartości jednego lub kilku początkowych wyrazów (np. $a_1$ albo $a_1$ i $a_2$),
  2. wzór pozwalający obliczyć kolejny wyraz (np. $a_{n+1}$ albo $a_{n+2}$) na podstawie wcześniejszych wyrazów oraz ewentualnie numeru $n$, dla każdego $n \in \mathbb{N}_+$.
```

W praktyce uczniowie najczęściej mylą się wtedy, gdy we wzorze rekurencyjnym obok wyrazu $a_n$ pojawia się również sam indeks $n$. Prześledź uważnie poniższy przykład – zobaczysz, jak uniknąć tego błędu w stu procentach przypadków.

```derivation
title: 'Przykład 1: Początkowe wyrazy ciągu rekurencyjnego z indeksem we wzorze'
intro: 'Ciąg $(a_n)$ jest określony rekurencyjnie dla każdego $n \ge 1$ warunkami: $a_1 = 3$ oraz $a_{n+1} = 2a_n - n$. Obliczymy wyrazy $a_2$, $a_3$, $a_4$ oraz $a_5$.'
task: 'a_{n+1} = 2a_n - n, \qquad a_1 = 3'
idea: 'Wzór rekurencyjny to przepis „następny wyraz z poprzedniego”. Żeby dostać wyraz o numerze $k$, wstawiamy $n = k - 1$, bo po lewej stoi $a_{n+1}$ – dla $a_2$ jest to $n = 1$. Litera $n$ występuje też samodzielnie, więc przy $a_3$ odejmujemy $2$, a nie $3$.'
steps:
  - eq: 'a_2 = 2a_1 - 1 = 2 \cdot 3 - 1 = 5'
    op: 'Dla $a_3$ wstawiamy $n = 2$'
    why: 'Indeks po lewej to $n + 1 = 3$, więc $n = 2$ – i właśnie $2$ odejmujemy. Potrzebny wyraz $a_2 = 5$ mamy z poprzedniego wiersza: każdy krok korzysta z wyniku poprzedniego, więc błąd na początku psuje wszystkie dalsze wyrazy.'
  - eq: 'a_3 = 2a_2 - 2 = 2 \cdot 5 - 2 = 8'
    op: 'Dla $a_4$ wstawiamy $n = 3$'
  - eq: 'a_4 = 2a_3 - 3 = 2 \cdot 8 - 3 = 13'
    op: 'Dla $a_5$ wstawiamy $n = 4$'
  - eq: 'a_5 = 2a_4 - 4 = 2 \cdot 13 - 4 = 22'
final: 'a_2 = 5, \quad a_3 = 8, \quad a_4 = 13, \quad a_5 = 22'
result: 'Pięć początkowych wyrazów ciągu $(a_n)$ to kolejno: $3,\; 5,\; 8,\; 13,\; 22$. Szybka kontrola nawyku: w każdym kroku odejmowana liczba jest o $1$ mniejsza od indeksu obliczanego wyrazu ($a_2 \to -1$, $a_3 \to -2$, $a_4 \to -3$, $a_5 \to -4$).'
```

```callout
kind: wskazowka
title: Złota reguła przy indeksach w rekurencji
text: |
  Gdy wzór podaje przepis na $a_{n+1}$, a Ty chcesz obliczyć wyraz $a_4$, najpierw zapisz na boku wartość $n = 3$, a dopiero potem podstawiaj ją w **każdym** miejscu wzoru. Jeśli wzór podaje przepis na $a_{n+2}$ (jak w ciągu Fibonacciego $F_{n+2} = F_{n+1} + F_n$), to dla wyznaczenia $F_4$ podstawiasz $n = 2$.
```

## Badanie monotoniczności ciągu: dlaczego pierwsze trzy wyrazy potrafią oszukać?

Przejdźmy do drugiego wielkiego pytania tej lekcji: jak rozstrzygnąć z absolutną pewnością, czy dany ciąg rośnie, czy maleje? Sprawdź, dlaczego samo wypisanie kilku pierwszych wyrazów jest zawodną metodą.

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Trzy wyrazy to za mało: cₙ = n² − 7n + 15'
caption: 'Liczby nad odcinkami to różnice sąsiadów cₙ₊₁ − cₙ. Suwak „Ile wyrazów” wydłuża listę, suwak n pokazuje rachunek dla wybranego wyrazu.'
height: 440
params: { tryb: ciagi, rodzaj: wzor, wzor: kwadratowy-c, roznice: true }
controls:
  - { id: ile, label: 'Ile wyrazów', type: slider, min: 3, max: 9, step: 1, value: 3 }
  - { id: n, label: 'Numer wyrazu n', type: slider, min: 1, max: 9, step: 1, value: 1 }
steps:
  - title: Wygląda na malejący…
    text: 'Pierwsze trzy wyrazy to $9, 5, 3$, a różnice $-4$ i $-2$ są ujemne. Kusi, żeby powiedzieć „ciąg malejący”.'
    state: { ile: 3, n: 0 }
  - title: …a jednak zawraca
    text: 'Dalej $c_4 = 3$, $c_5 = 5$, $c_6 = 9$. Różnice $-4, -2, 0, 2, 4$ zmieniają znak – ciąg jest **niemonotoniczny**.'
    focus: roznice
    state: { ile: 6, n: 0 }
  - title: Skąd ten zwrot?
    text: 'Różnica ogólna $c_{n+1} - c_n = 2n - 6$ jest ujemna dla $n < 3$, zerowa dla $n = 3$ i dodatnia od $n = 4$. Jeden rachunek z literą $n$ rozstrzyga sprawę dla wszystkich wyrazów naraz.'
    state: { ile: 8, n: 4 }
  - title: Twoja kolej
    text: 'Wydłużaj listę suwakiem i przewiduj kolejną różnicę, zanim się pojawi.'
    state: { ile: 9, n: 0 }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Punkty $(n, c_n)$ – tylko nad liczbami naturalnymi.'
  - id: roznice
    name: Różnice sąsiadów
    text: 'Liczby $c_{n+1} - c_n$: ujemna – w dół, zero – poziomo, dodatnia – w górę.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Suwak $n$ albo klik w punkt – rachunek ze wzoru pojawia się u góry.'
```

Rozważ ciąg dany wzorem ogólnym $c_n = n^2 - 7n + 15$ dla $n \ge 1$. Obliczmy jego trzy początkowe wyrazy:

| Indeks $n$ | Obliczenie $n^2 - 7n + 15$ | Wartość $c_n$ |
|---|---|---|
| $n = 1$ | $1 - 7 + 15$ | $9$ |
| $n = 2$ | $4 - 14 + 15$ | $5$ |
| $n = 3$ | $9 - 21 + 15$ | $3$ |

Na podstawie pierwszych trzech wyrazów ($9,\; 5,\; 3$) bardzo kusi wniosek: „ciąg $(c_n)$ jest malejący”. Sprawdźmy jednak dwa następne wyrazy: dla $n = 4$ obliczamy $16 - 28 + 15$, więc otrzymujemy $c_4 = 3$; dla $n = 5$ obliczamy $25 - 35 + 15$, więc otrzymujemy $c_5 = 5$.

Ciąg $(c_n)$ najpierw malał, między trzecim a czwartym wyrazem zatrzymał się, a od czwartego wyrazu zaczął rosnąć! Nie jest więc ani malejący, ani rosnący – jest **niemonotoniczny**. Ten prosty przykład pokazuje, po co wymyślono **ogólne kryteria monotoniczności**: potrzebujemy rachunku z literą $n$, który sprawdzi zachowanie sąsiednich wyrazów $a_{n+1}$ i $a_n$ naraz dla **wszystkich** nieskończenie wielu liczb $n \in \mathbb{N}_+$.

```callout
kind: definicja
title: Rodzaje monotoniczności ciągu (kryterium różnicy)
text: |
  Ciąg liczbowy $(a_n)$ nazywamy:
  - **rosnącym**, jeżeli dla każdego $n \in \mathbb{N}_+$ zachodzi $a_{n+1} - a_n > 0$ (czyli $a_{n+1} > a_n$),
  - **malejącym**, jeżeli dla każdego $n \in \mathbb{N}_+$ zachodzi $a_{n+1} - a_n < 0$ (czyli $a_{n+1} < a_n$),
  - **niemalejącym**, jeżeli dla każdego $n \in \mathbb{N}_+$ zachodzi $a_{n+1} - a_n \ge 0$,
  - **nierosnącym**, jeżeli dla każdego $n \in \mathbb{N}_+$ zachodzi $a_{n+1} - a_n \le 0$,
  - **stałym**, jeżeli dla każdego $n \in \mathbb{N}_+$ zachodzi $a_{n+1} - a_n = 0$ (wszystkie wyrazy są równe).

  Jeżeli ciąg nie spełnia żadnego z powyższych warunków (na przykład raz rośnie, a raz maleje), nazywamy go **niemonotonicznym**.
```

Do badania monotoniczności na poziomie rozszerzonym używamy dwóch metod algebraicznych:
1. **Metoda różnicy $a_{n+1} - a_n$** – metoda całkowicie **uniwersalna**, działająca dla każdego ciągu (bez żadnych założeń o znakach wyrazów). Sprawdza się znakomicie dla ciągów wielomianowych, wymiernych i zawierających sumy.
2. **Metoda ilorazu $\frac{a_{n+1}}{a_n}$** – niezwykle wygodna dla ciągów z potęgami wykładniczymi (typu $3^n$) lub iloczynami, ponieważ przy dzieleniu potęgi pięknie się skracają. **Uwaga:** tę metodę wolno stosować **wyłącznie wtedy, gdy wszystkie wyrazy ciągu są dodatnie** ($a_n > 0$ dla każdego $n \in \mathbb{N}_+$)!

Dlaczego założenie $a_n > 0$ w metodzie ilorazu jest absolutnie niezbędne? Zobacz kontrprzykład: dla ciągu $d_n = -2^n$ kolejne wyrazy to $-2,\; -4,\; -8,\; -16,\; \dots$. Każda kolejna liczba jest mniejsza od poprzedniej, więc ciąg $(d_n)$ jest ściśle **malejący**. Tymczasem iloraz sąsiednich wyrazów $\frac{-2^{n+1}}{-2^n}$ skraca się do liczby $2$, która jest większa od $1$! Dlaczego wyszło więcej niż $1$ dla ciągu malejącego? Ponieważ przechodząc od nierówności $d_{n+1} < d_n$ do ilorazu, dzielimy obie strony przez **ujemną** liczbę $d_n$, co odwraca zwrot nierówności na $\frac{d_{n+1}}{d_n} > 1$. Dlatego zawsze przed użyciem metody ilorazu zapisuj jawnie: „ponieważ $b_n > 0$ dla każdego $n \in \mathbb{N}_+$...”.

```recap
title: Narzędzia algebraiczne przydatne w badaniu monotoniczności
prompt: Przypomnij sobie dwa przekształcenia, z których będziemy korzystać w metodzie różnicy i metodzie ilorazu.
tabs:
  - label: Wyłączanie przed nawias i wspólny mianownik
    text: 'Różnicę dwóch ułamków algebraicznych $\frac{A}{B} - \frac{C}{D}$ sprowadzamy do wspólnego mianownika $B \cdot D$, uważając na znak minus przed drugim iloczynem w liczniku: $\frac{A \cdot D - C \cdot B}{B \cdot D}$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyrażeń algebraicznych
  - label: Dzielenie potęg o tej samej podstawie
    text: 'Dla dowolnej liczby $a \neq 0$ zachodzi własność $a^{n+1} = a^n \cdot a$, skąd iloraz $\frac{a^{n+1}}{a^n}$ skraca się od razu do samej podstawy $a$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Jak to się łączy z metodą różnicy i metodą ilorazu?
    text: 'W ciągach wymiernych wspólny mianownik ujawnia stały znak licznika i mianownika w różnicy $a_{n+1} - a_n$. W ciągach z potęgą $a^n$ dzielenie w ilorazie $\frac{b_{n+1}}{b_n}$ redukuje wykładnik $n$ w jednym ruchu.'
```

Zobacz teraz obie metody w pełnej okazałości na dwóch klasycznych przykładach maturalnych.

```derivation
title: 'Przykład 2 (metoda różnicy): Monotoniczność ciągu wymiernego'
intro: 'Zbadamy monotoniczność ciągu dla każdego $n \in \mathbb{N}_+$.'
task: 'a_n = \frac{2n - 1}{n + 3}'
idea: 'Ciąg jest rosnący, gdy każdy następny wyraz jest większy od poprzedniego, czyli gdy $a_{n+1} - a_n > 0$ dla każdego $n$. Tę różnicę liczymy ogólnie, z literą $n$: sprowadzamy do wspólnego mianownika i badamy znak licznika i mianownika.'
steps:
  - label: 'Wyraz następny'
    eq: 'a_{n+1} = \frac{2(n + 1) - 1}{(n + 1) + 3}'
    note: 'W miejsce każdego $n$ we wzorze wstawiamy $(n + 1)$ – w nawiasie.'
    op: 'Upraszczamy licznik i mianownik'
  - eq: 'a_{n+1} = \frac{2n + 1}{n + 4}'
    op: 'Tworzymy różnicę $a_{n+1} - a_n$'
  - label: 'Różnica'
    eq: 'a_{n+1} - a_n = \frac{2n + 1}{n + 4} - \frac{2n - 1}{n + 3}'
    op: 'Sprowadzamy do wspólnego mianownika $(n + 4)(n + 3)$'
    why: 'Pierwszy ułamek rozszerzamy przez $(n + 3)$, drugi przez $(n + 4)$ – rozszerzanie nie zmienia wartości ułamka. Ułamki o tym samym mianowniku odejmujemy, odejmując liczniki.'
  - eq: 'a_{n+1} - a_n = \frac{(2n + 1)(n + 3) - (2n - 1)(n + 4)}{(n + 4)(n + 3)}'
    op: 'Wymnażamy oba iloczyny w liczniku; drugi wynik zostawiamy w nawiasie'
    why: 'Każdy wyraz jednego nawiasu mnożymy przez każdy wyraz drugiego: $(2n + 1)(n + 3) = 2n^2 + 7n + 3$, a $(2n - 1)(n + 4) = 2n^2 + 7n - 4$. Minus stoi przed całym drugim iloczynem – nawias chroni przed błędem znaku przy $-4$.'
  - eq: 'a_{n+1} - a_n = \frac{(2n^2 + 7n + 3) - (2n^2 + 7n - 4)}{(n + 4)(n + 3)}'
    op: 'Opuszczamy nawias ze zmianą znaków i redukujemy wyrazy podobne'
    why: 'Minus przed nawiasem zmienia znak każdego wyrazu w środku. Wyrazy $2n^2$ i $7n$ się znoszą, a $3 - (-4) = 7$.'
  - label: 'Znak'
    eq: 'a_{n+1} - a_n = \frac{7}{(n + 4)(n + 3)}'
    op: 'Badamy znak licznika i mianownika dla $n \in \mathbb{N}_+$'
    why: 'Licznik $7$ jest dodatni. Dla $n \ge 1$ mamy $n + 4 \ge 5 > 0$ oraz $n + 3 \ge 4 > 0$, a iloczyn liczb dodatnich jest dodatni. Liczba dodatnia podzielona przez dodatnią daje wynik dodatni.'
final: 'a_{n+1} - a_n > 0 \quad \text{dla każdego } n \in \mathbb{N}_+'
result: 'Ponieważ $a_{n+1} - a_n > 0$ dla każdego $n \in \mathbb{N}_+$, ciąg $(a_n)$ jest ściśle rosnący. Szybka kontrola na początkowych wyrazach: $a_1 = 0{,}25$, $a_2 = 0{,}60$, $a_3 \approx 0{,}83$ – wyrazy rzeczywiście rosną.'
```

```derivation
title: 'Przykład 3 (metoda ilorazu): Monotoniczność ciągu wykładniczo-wymiernego'
intro: 'Zbadamy monotoniczność ciągu dla każdego $n \in \mathbb{N}_+$.'
task: 'b_n = \frac{3^n}{n + 1}'
idea: 'Gdy wszystkie wyrazy są dodatnie, wystarczy sprawdzić, „ile razy” następny wyraz jest większy od poprzedniego: jeśli $\frac{b_{n+1}}{b_n} > 1$, to $b_{n+1} > b_n$. Iloraz jest tu wygodniejszy od różnicy, bo potęgi $3^{n+1}$ i $3^n$ się skrócą.'
steps:
  - label: 'Dodatniość'
    eq: 'b_n = \frac{3^n}{n + 1} > 0'
    note: 'Dla $n \ge 1$ potęga $3^n$ jest dodatnia i mianownik $n + 1 \ge 2$ jest dodatni.'
    op: 'Zapisujemy wyraz następny $b_{n+1}$'
    why: 'Dodatniość jest potrzebna: z $\frac{b_{n+1}}{b_n} > 1$ dostajemy $b_{n+1} > b_n$, mnożąc obie strony przez $b_n$ – a mnożenie nierówności zachowuje jej zwrot tylko dla liczby dodatniej.'
  - eq: 'b_{n+1} = \frac{3^{n+1}}{(n + 1) + 1} = \frac{3^{n+1}}{n + 2}'
    op: 'Dzielimy $b_{n+1}$ przez $b_n$'
    why: 'Dzielenie przez ułamek $b_n$ to mnożenie przez jego odwrotność $\frac{n + 1}{3^n}$.'
  - label: 'Iloraz'
    eq: '\frac{b_{n+1}}{b_n} = \frac{3^{n+1}}{n + 2} \cdot \frac{n + 1}{3^n}'
    op: 'Rozpisujemy $3^{n+1} = 3^n \cdot 3$ i skracamy $3^n$'
    why: 'Potęga o wykładniku o $1$ większym to jeszcze jedno mnożenie przez $3$. Czynnik $3^n$ stoi w liczniku i w mianowniku, a $3^n > 0$, więc się skraca.'
  - eq: '\frac{b_{n+1}}{b_n} = \frac{3(n + 1)}{n + 2} = \frac{3n + 3}{n + 2}'
    op: 'Odejmujemy $1$, żeby porównać iloraz z jedynką'
    why: 'Iloraz jest większy od $1$ dokładnie wtedy, gdy różnica „iloraz minus $1$” jest dodatnia, a znak ułamka łatwo odczytać. Jedynkę zapisujemy jako $\frac{n + 2}{n + 2}$, żeby mieć wspólny mianownik.'
  - eq: '\frac{b_{n+1}}{b_n} - 1 = \frac{3n + 3}{n + 2} - \frac{n + 2}{n + 2}'
    op: 'Odejmujemy liczniki: $(3n + 3) - (n + 2) = 2n + 1$'
  - label: 'Znak'
    eq: '\frac{b_{n+1}}{b_n} - 1 = \frac{2n + 1}{n + 2}'
    op: 'Badamy znak ułamka dla $n \in \mathbb{N}_+$'
    why: 'Dla $n \ge 1$ licznik $2n + 1 \ge 3$ i mianownik $n + 2 \ge 3$ są dodatnie, więc ułamek jest dodatni. Zatem $\frac{b_{n+1}}{b_n} - 1 > 0$, czyli $\frac{b_{n+1}}{b_n} > 1$.'
final: '\frac{b_{n+1}}{b_n} > 1 \quad \text{oraz} \quad b_n > 0 \implies b_{n+1} > b_n'
result: 'Ponieważ wszystkie wyrazy ciągu $(b_n)$ są dodatnie i dla każdego $n \in \mathbb{N}_+$ zachodzi $\frac{b_{n+1}}{b_n} > 1$, ciąg $(b_n)$ jest rosnący. Szybka kontrola: $b_1 = 1{,}5$, $b_2 = 3$, $b_3 = 6{,}75$ – każdy kolejny wyraz jest wyraźnie większy.'
```

```match
title: Dobierz metodę i rozpoznaj zachowanie ciągu
pairs:
  - left: '$a_n = \frac{4n - 1}{n + 1}$'
    right: 'Metoda różnicy $a_{n+1} - a_n$: ciąg ściśle rosnący'
  - left: '$b_n = \frac{5^n}{2n + 1}$'
    right: 'Metoda ilorazu $\frac{b_{n+1}}{b_n}$ (wyrazy dodatnie): ciąg ściśle rosnący'
  - left: '$c_n = (-1)^n \cdot 3$'
    right: 'Wyrazy zmieniają znak na przemian ($-3, 3, -3, \dots$): ciąg niemonotoniczny'
  - left: '$d_n = -3^n$'
    right: 'Uwaga na ujemne wyrazy (nie stosuj bezkrytycznie ilorazu!): ciąg ściśle malejący'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Rekurencja odwołująca się do dwóch poprzednich wyrazów'
prompt: 'Ciąg $(a_n)$ jest określony rekurencyjnie dla każdego $n \ge 1$ warunkami: $a_1 = 2$, $a_2 = 5$ oraz $a_{n+2} = 2a_{n+1} - a_n + 3$. Oblicz wyrazy $a_3$, $a_4$ oraz $a_5$, a następnie rozstrzygnij, czy ciąg $(a_n)$ jest ciągiem arytmetycznym.'
hint: 'Aby obliczyć $a_3$, podstaw we wzorze rekurencyjnym $n = 1$; aby obliczyć $a_4$, podstaw $n = 2$. Aby sprawdzić, czy ciąg jest arytmetyczny, porównaj różnice $a_2 - a_1$ oraz $a_3 - a_2$.'
idea: 'Ten wzór tworzy każdy wyraz z **dwóch** poprzednich: dla wyrazu o numerze $k$ wstawiamy $n = k - 2$, bo po lewej stoi $a_{n+2}$. Ciąg arytmetyczny ma stałą różnicę między każdą parą sąsiednich wyrazów – żeby to wykluczyć, wystarczy jedna para różnic, które się nie zgadzają.'
parts:
  - label: 'a) wyrazy $a_3$, $a_4$, $a_5$'
    task: 'a_{n+2} = 2a_{n+1} - a_n + 3'
    idea: 'Dla $a_3$ wstawiamy $n = 1$ (bo $n + 2 = 3$) – oba potrzebne wyrazy $a_1 = 2$ i $a_2 = 5$ są podane w treści.'
    steps:
      - eq: 'a_3 = 2a_2 - a_1 + 3 = 2 \cdot 5 - 2 + 3 = 11'
        op: 'Dla $a_4$ wstawiamy $n = 2$'
        why: 'Z $n + 2 = 4$ wynika $n = 2$, więc potrzebne są dwa poprzednie wyrazy: $a_3 = 11$ i $a_2 = 5$.'
      - eq: 'a_4 = 2a_3 - a_2 + 3 = 2 \cdot 11 - 5 + 3 = 20'
        op: 'Dla $a_5$ wstawiamy $n = 3$'
      - eq: 'a_5 = 2a_4 - a_3 + 3 = 2 \cdot 20 - 11 + 3 = 32'
    final: 'a_3 = 11, \quad a_4 = 20, \quad a_5 = 32'
  - label: 'b) czy ciąg jest arytmetyczny?'
    task: 'a_2 - a_1 = a_3 - a_2\,?'
    steps:
      - eq: 'a_2 - a_1 = 5 - 2 = 3'
        op: 'Liczymy drugą różnicę'
      - eq: 'a_3 - a_2 = 11 - 5 = 6'
        op: 'Porównujemy obie różnice'
        why: 'W ciągu arytmetycznym różnica sąsiednich wyrazów jest wszędzie taka sama. Jedna niezgodność wystarczy, żeby wykluczyć arytmetyczność.'
    final: 'a_3 - a_2 = 6 \neq 3 = a_2 - a_1'
result: 'Ciąg $(a_n)$ nie jest arytmetyczny, ponieważ $a_3 - a_2 \neq a_2 - a_1$. Kolejne różnice to $3,\; 6,\; 9,\; 12$ – to same różnice tworzą ciąg arytmetyczny o różnicy $3$, co wynika z przekształcenia wzoru do postaci $(a_{n+2} - a_{n+1}) - (a_{n+1} - a_n) = 3$.'
```

```reveal
title: 'Zadanie 2: Badanie monotoniczności ciągu wymiernego metodą różnicy'
prompt: 'Zbadaj monotoniczność ciągu określonego wzorem $a_n = \frac{3n + 5}{2n + 1}$ dla każdego $n \in \mathbb{N}_+$.'
hint: 'Wyznacz wzór na $a_{n+1}$, zapisz różnicę $a_{n+1} - a_n$ i sprowadź ułamki do wspólnego mianownika $(2n + 3)(2n + 1)$.'
idea: 'Metoda różnicy: ciąg jest malejący, gdy każdy następny wyraz jest mniejszy od poprzedniego, czyli $a_{n+1} - a_n < 0$ dla każdego $n$. Wyznaczamy $a_{n+1}$, odejmujemy, sprowadzamy do wspólnego mianownika i badamy znak.'
steps:
  - eq: 'a_{n+1} = \frac{3(n + 1) + 5}{2(n + 1) + 1} = \frac{3n + 8}{2n + 3}'
    note: 'W miejsce każdego $n$ wstawiamy $(n + 1)$ – w nawiasie.'
    op: 'Tworzymy różnicę $a_{n+1} - a_n$'
  - eq: 'a_{n+1} - a_n = \frac{3n + 8}{2n + 3} - \frac{3n + 5}{2n + 1}'
    op: 'Sprowadzamy do wspólnego mianownika $(2n + 3)(2n + 1)$'
    why: 'Pierwszy ułamek rozszerzamy przez $(2n + 1)$, drugi przez $(2n + 3)$ – wartości się nie zmieniają, a ułamki o wspólnym mianowniku odejmujemy, odejmując liczniki.'
  - eq: 'a_{n+1} - a_n = \frac{(3n + 8)(2n + 1) - (3n + 5)(2n + 3)}{(2n + 3)(2n + 1)}'
    op: 'Wymnażamy nawiasy w liczniku'
    why: 'Każdy wyraz jednego nawiasu mnożymy przez każdy wyraz drugiego: $(3n + 8)(2n + 1) = 6n^2 + 3n + 16n + 8 = 6n^2 + 19n + 8$, a $(3n + 5)(2n + 3) = 6n^2 + 9n + 10n + 15 = 6n^2 + 19n + 15$.'
  - eq: 'a_{n+1} - a_n = \frac{(6n^2 + 19n + 8) - (6n^2 + 19n + 15)}{(2n + 3)(2n + 1)}'
    op: 'Redukujemy wyrazy podobne w liczniku'
    why: 'Minus przed nawiasem zmienia znaki wszystkich wyrazów w środku: $6n^2$ i $19n$ znoszą się całkowicie, zostaje $8 - 15 = -7$.'
  - eq: 'a_{n+1} - a_n = \frac{-7}{(2n + 3)(2n + 1)}'
    op: 'Badamy znak licznika i mianownika dla $n \in \mathbb{N}_+$'
    why: 'Licznik $-7$ jest ujemny, a dla $n \ge 1$ oba czynniki mianownika są dodatnie ($2n + 3 \ge 5$ oraz $2n + 1 \ge 3$). Liczba ujemna podzielona przez dodatnią daje wynik ujemny.'
final: 'a_{n+1} - a_n < 0 \quad \text{dla każdego } n \in \mathbb{N}_+'
result: 'Ponieważ $a_{n+1} - a_n < 0$ dla każdego $n \in \mathbb{N}_+$, ciąg $(a_n)$ jest malejący. Kontrola początkowych wyrazów: $a_1 \approx 2{,}67$, $a_2 = 2{,}20$, $a_3 = 2$ – wyrazy konsekwentnie maleją.'
```

```reveal
title: 'Zadanie 3: Rozstrzyganie niemonotoniczności i wyznaczanie przedziału wzrostu'
prompt: 'Dany jest ciąg o wyrazie ogólnym $c_n = \frac{n^2 + 4}{n}$ dla $n \in \mathbb{N}_+$. Rozstrzygnij, czy ciąg $(c_n)$ jest monotoniczny. Jeśli nie jest monotoniczny, wskaż, od którego wyrazu jego wartości zaczynają ściśle rosnąć.'
hint: 'Zapisz wzór ciągu w prostszej postaci $c_n = n + \frac{4}{n}$, a następnie oblicz różnicę $c_{n+1} - c_n$ i zbadaj, dla jakich liczb naturalnych $n$ jest ona ujemna, a dla jakich dodatnia.'
idea: 'Znak różnicy $c_{n+1} - c_n$ może zależeć od $n$ – wtedy ciąg nie jest monotoniczny. Najpierw upraszczamy wzór i liczymy różnicę ogólnie, a potem osobno sprawdzamy przypadek $n = 1$ i przypadek $n \ge 2$.'
parts:
  - label: 'Różnica $c_{n+1} - c_n$'
    task: 'c_n = \frac{n^2 + 4}{n}'
    steps:
      - eq: 'c_n = n + \frac{4}{n}'
        note: 'Każdy składnik licznika dzielimy przez $n$ – wolno, bo $n \ge 1$, więc $n \neq 0$.'
        op: 'Zapisujemy różnicę $c_{n+1} - c_n$'
        why: 'Rozbita postać skraca rachunki: części całkowite $n + 1$ i $n$ odejmiemy osobno, a ułamki osobno.'
      - eq: 'c_{n+1} - c_n = \left(n + 1 + \frac{4}{n + 1}\right) - \left(n + \frac{4}{n}\right)'
        op: 'Opuszczamy nawiasy i redukujemy $n - n = 0$'
      - eq: 'c_{n+1} - c_n = 1 + \frac{4}{n + 1} - \frac{4}{n}'
        op: 'Sprowadzamy ułamki do wspólnego mianownika $n(n + 1)$'
        why: 'Pierwszy ułamek rozszerzamy przez $n$, drugi przez $(n + 1)$; potem odejmujemy liczniki.'
      - eq: 'c_{n+1} - c_n = 1 + \frac{4n - 4(n + 1)}{n(n + 1)}'
        op: 'Wymnażamy nawias w liczniku: $4n - 4n - 4 = -4$'
      - eq: 'c_{n+1} - c_n = 1 - \frac{4}{n(n + 1)}'
        op: 'Zapisujemy $1$ jako $\frac{n(n + 1)}{n(n + 1)}$ i łączymy w jeden ułamek'
        why: 'Mianownik $n(n + 1)$ jest dodatni dla $n \in \mathbb{N}_+$, więc znak całej różnicy zależy już tylko od licznika $n(n + 1) - 4$.'
    final: 'c_{n+1} - c_n = \frac{n(n + 1) - 4}{n(n + 1)}'
  - label: 'a) $n = 1$'
    task: 'c_2 - c_1'
    steps:
      - eq: 'c_2 - c_1 = \frac{1 \cdot 2 - 4}{1 \cdot 2}'
        op: 'Liczymy: $1 \cdot 2 - 4 = -2$'
    final: 'c_2 - c_1 = \frac{-2}{2} = -1 < 0'
  - label: 'b) $n \ge 2$'
    task: 'n(n + 1) - 4 > 0\,?'
    steps:
      - eq: 'n \ge 2, \qquad n + 1 \ge 3'
        op: 'Mnożymy te nierówności stronami'
        why: 'Wszystkie liczby są dodatnie, a iloczyn większych liczb dodatnich jest większy – stąd $n(n + 1) \ge 2 \cdot 3$.'
      - eq: 'n(n + 1) \ge 2 \cdot 3 = 6'
        op: 'Odejmujemy $4$ od obu stron'
    final: 'n(n + 1) - 4 \ge 2 > 0, \quad \text{więc} \quad c_{n+1} - c_n > 0 \quad \text{dla każdego } n \ge 2'
result: 'Ciąg $(c_n)$ jest niemonotoniczny (bo $c_2 < c_1$, lecz $c_3 > c_2$). Począwszy od drugiego wyrazu ($n \ge 2$), wyrazy tego ciągu ściśle rosną. Początkowe wyrazy potwierdzają rachunek: $c_1 = 5$, $c_2 = 4$, $c_3 = 4\frac{1}{3}$, $c_4 = 5$, $c_5 = 5{,}8$ – najmniejszy wyraz to $c_2 = 4$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ciąg $(a_n)$ jest określony rekurencyjnie dla $n \ge 1$ warunkami $a_1 = 2$ oraz $a_{n+1} = 2a_n - n + 1$. Ile wynosi wyraz $a_4$?'
    options:
      - text: '$7$'
        feedback: 'Liczba $7$ to wartość wyrazu $a_3$, a pytanie dotyczy wyrazu $a_4$.'
      - text: '$11$'
        feedback: 'Uwaga na pułapkę indeksu! Obliczając $a_4$, podstawiasz $n = 3$, a nie $n = 4$ (dla $n = 4$ wyszłoby $2 \cdot 7 - 4 + 1 = 11$, co jest błędne).'
      - text: '$12$'
        correct: true
      - text: '$14$'
        feedback: 'Sprawdź wyraz $a_2$: dla $n = 1$ obliczamy $2 \cdot 2 - 1 + 1$, co daje $a_2 = 4$, następnie $a_3 = 7$ i dopiero z tego $a_4$.'
    explanation: |
      Obliczamy wyrazy kolejno, pilnując wartości indeksu $n$ w każdym kroku. Dla $n = 1$:

      $$
      a_2 = 2 \cdot 2 - 1 + 1 = 4
      $$

      Dla $n = 2$:

      $$
      a_3 = 2 \cdot 4 - 2 + 1 = 7
      $$

      Dla $n = 3$:

      $$
      a_4 = 2 \cdot 7 - 3 + 1 = 12
      $$
  - question: 'Które z poniższych stwierdzeń poprawnie opisuje ciąg nieskończony $(a_n)$ jako funkcję?'
    options:
      - text: 'Dziedziną ciągu jest zbiór $\mathbb{N}_+$, więc wykresem ciągu jest zbiór odosobnionych punktów $(n, a_n)$.'
        correct: true
      - text: 'Dziedziną ciągu jest przedział $\langle 1, +\infty)$, a wykresem ciągu jest ciągła krzywa.'
        feedback: 'Ciąg nie przyjmuje argumentów ułamkowych takich jak $1{,}5$ ani $\sqrt{2}$ – jego dziedziną są wyłącznie liczby naturalne dodatnie.'
      - text: 'Zbiorem wartości ciągu liczbowego mogą być wyłącznie liczby naturalne.'
        feedback: 'Dziedziną ciągu są liczby naturalne dodatnie, ale jego wyrazami (wartościami funkcji) mogą być dowolne liczby rzeczywiste – także ujemne lub niewymierne.'
      - text: 'Ciąg określony rekurencyjnie nie jest funkcją, ponieważ nie ma podanego wzoru ogólnego.'
        feedback: 'Sposób opisu nie zmienia istoty pojęcia: poprawnie zadana rekurencja przyporządkowuje każdemu $n \in \mathbb{N}_+$ dokładnie jedną liczbę $a_n$, więc wyznacza funkcję.'
    explanation: |
      Ciąg nieskończony to funkcja $a \colon \mathbb{N}_+ \to \mathbb{R}$. Ponieważ dziedzina składa się wyłącznie z kolejnych liczb całkowitych dodatnich $1, 2, 3, \dots$, wykres składa się wyłącznie z oddzielnych punktów $(1, a_1), (2, a_2), \dots$ bez łączenia ich linią.
  - question: 'Rozważ ciąg o wyrazie ogólnym $d_n = -3 \cdot 2^n$ dla $n \ge 1$. Uczeń obliczył iloraz $\frac{d_{n+1}}{d_n} = 2 > 1$ i stwierdził, że ciąg $(d_n)$ jest rosnący. Oceń to rozumowanie.'
    options:
      - text: 'Rozumowanie jest poprawne, ponieważ iloraz każdego ciągu geometrycznego większy od $1$ oznacza wzrost.'
        feedback: 'Wypisz pierwsze trzy wyrazy: $d_1 = -6$, $d_2 = -12$, $d_3 = -24$. Każdy kolejny wyraz jest mniejszy od poprzedniego!'
      - text: 'Iloraz został źle obliczony – powinien wynosić $-2$.'
        feedback: 'Iloraz dwóch liczb ujemnych $\frac{-3 \cdot 2^{n+1}}{-3 \cdot 2^n}$ jest rzeczywiście równy $+2$, błąd nie leży w dzieleniu.'
      - text: 'Ciąg $(d_n)$ jest niemonotoniczny, ponieważ przed potęgą stoi znak minus.'
        feedback: 'Wszystkie wyrazy są ujemne (nie zmieniają znaku na przemian), a ich wartości konsekwentnie maleją.'
      - text: 'Rozumowanie jest błędne, ponieważ wyrazy ciągu są ujemne; dla $d_n < 0$ warunek $\frac{d_{n+1}}{d_n} > 1$ oznacza $d_{n+1} < d_n$, więc ciąg jest malejący.'
        correct: true
    explanation: |
      Metoda ilorazu z warunkiem $\frac{a_{n+1}}{a_n} > 1 \iff a_{n+1} > a_n$ działa wyłącznie dla ciągów o wyrazach **dodatnich**. W ciągu $d_n = -3 \cdot 2^n$ każdy wyraz jest ujemny ($d_n < 0$). Sprawdzając metodą różnicy:

      $$
      d_{n+1} - d_n = -3 \cdot 2^{n+1} - (-3 \cdot 2^n)
      $$

      Korzystając z własności potęg $2^{n+1} = 2 \cdot 2^n$, zapisujemy $-3 \cdot 2^{n+1} = -6 \cdot 2^n$:

      $$
      d_{n+1} - d_n = -6 \cdot 2^n + 3 \cdot 2^n = -3 \cdot 2^n < 0
      $$

      Zatem ciąg $(d_n)$ jest ściśle malejący.
  - question: 'Który z poniższych ciągów (dla $n \in \mathbb{N}_+$) jest **malejący**?'
    options:
      - text: '$a_n = \frac{2n - 3}{n + 1}$'
        feedback: 'Oblicz początkowe wyrazy: $a_1 = -\frac{1}{2}$, $a_2 = \frac{1}{3}$, $a_3 = \frac{3}{4}$. Różnica $a_{n+1} - a_n = \frac{5}{(n + 2)(n + 1)} > 0$, więc ten ciąg jest rosnący.'
      - text: '$b_n = \frac{n + 4}{n + 1}$'
        correct: true
      - text: '$c_n = n^2 - 5n$'
        feedback: 'Sprawdź wyrazy: $c_1 = -4$, $c_2 = -6$, $c_3 = -6$, $c_4 = -4$. Ten ciąg najpierw maleje, a potem rośnie, więc jest niemonotoniczny.'
      - text: '$d_n = \frac{2^n}{n}$'
        feedback: 'Sprawdź wyrazy: $d_1 = 2$, $d_2 = 2$, $d_3 = \frac{8}{3}$. Ciąg jest niemalejący, a nie malejący.'
    explanation: |
      Dla ciągu $b_n = \frac{n + 4}{n + 1}$ można zapisać $b_n = 1 + \frac{3}{n + 1}$. Obliczamy różnicę $b_{n+1} - b_n$:

      $$
      b_{n+1} - b_n = \left(1 + \frac{3}{n + 2}\right) - \left(1 + \frac{3}{n + 1}\right)
      $$

      $$
      b_{n+1} - b_n = \frac{3(n + 1) - 3(n + 2)}{(n + 2)(n + 1)}
      $$

      $$
      b_{n+1} - b_n = \frac{-3}{(n + 2)(n + 1)} < 0
      $$

      Ponieważ różnica jest ujemna dla każdego $n \in \mathbb{N}_+$, ciąg $(b_n)$ jest ściśle malejący.
```

## Podsumowanie

- **Ciąg jako funkcja:** ciąg nieskończony to funkcja $a \colon \mathbb{N}_+ \to \mathbb{R}$, a jego wykres to zawsze zbiór odosobnionych punktów $(n, a_n)$, których nie łączymy linią ciągłą.
- **Dwa filary rekurencji:** aby definicja rekurencyjna jednoznacznie wyznaczała ciąg, musi zawierać zarówno **warunek początkowy** (jeden wyraz dla kroku wstecz o $1$, dwa wyrazy dla kroku wstecz o $2$), jak i **wzór przejścia**. Obliczając $a_k$ ze wzoru na $a_{n+1}$, podstawiaj $n = k - 1$ w każdym miejscu wzoru.
- **Nie zgaduj monotoniczności z początkowych wyrazów:** nawet jeśli pierwsze trzy wyrazy maleją (jak w $c_n = n^2 - 7n + 15$), ciąg może zawrócić i okazać się niemonotoniczny. Monotoniczność trzeba udowodnić dla ogólnego $n \in \mathbb{N}_+$.
- **Metoda różnicy jest uniwersalna:** dla każdego ciągu znak wyrażenia $a_{n+1} - a_n$ rozstrzyga o monotoniczności (znak dodatni oznacza ciąg rosnący, ujemny – malejący, zmiana znaku – ciąg niemonotoniczny).
- **Metoda ilorazu wymaga dodatniości wyrazów:** porównywanie $\frac{a_{n+1}}{a_n}$ z jedynką jest bezcenne przy potęgach $a^n$, lecz działa wprost **wyłącznie wtedy, gdy wcześniej wykażesz, że $a_n > 0$ dla każdego $n \in \mathbb{N}_+$**.
