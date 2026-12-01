---
title: 'Powtórka przed maturą rozszerzoną cz. 1: algebra, parametr, granice, szeregi i pochodne'
requirements: ["II.1", "II.3", "II.5", "III.1", "III.2", "III.3", "III.5", "VI.1", "VI.2", "XIII.1", "XIII.3", "XIII.4", "XIII.5", "XIII.6"]
minutes: 60
status: szkic
goals:
  - 'połączysz w spójny system najważniejsze metody algebry i analizy z poziomu rozszerzonego: dzielenie z resztą, logarytmy z zamianą podstawy, wzory na sześciany, wzory Viète''a, analizę parametru, twierdzenie Bézouta, nierówności wielomianowe i wymierne, granice ciągów i funkcji, szereg geometryczny oraz rachunek różniczkowy,'
  - rozpoznasz po konkretnych sygnałach w treści zadania, od jakiego warunku lub przekształcenia należy rozpocząć rozwiązanie, aby uniknąć utraty punktów za brak założeń,
  - przećwiczysz wieloetapowe zadania otwarte z pełnym uzasadnieniem każdego kroku oraz sprawdzisz swoją gotowość w przekrojowym teście diagnostycznym.
keywords:
  - powtórka maturalna
  - dzielenie z resztą
  - zamiana podstawy logarytmu
  - wzory na sześciany
  - wzory Viète'a
  - równanie z parametrem
  - twierdzenie Bézouta
  - nierówność wymierna
  - granica ciągu
  - szereg geometryczny
  - granica funkcji
  - pochodna i optymalizacja
---

## Mapa algebry i analizy rozszerzonej – jak rozpoznać właściwe narzędzie?

Wyobraź sobie ślusarza, który stoi przed drzwiami z pękiem dwunastu kluczy. Na sprawdzianie z jednego działu ktoś podaje właściwy klucz prosto do ręki, bo temat działu widnieje w nagłówku. Na maturze rozszerzonej nagłówków brakuje, a jedno zadanie często wymaga użycia dwóch albo trzech kluczy po kolei – na przykład najpierw trzeba obliczyć granicę ciągu, potem potraktować tę granicę jako sumę szeregu geometrycznego, a na końcu sprawdzić warunek zbieżności.

Najwięcej czasu i punktów na egzaminie nie pochłaniają trudne rachunki, lecz **wybór złej drogi na starcie**. Jeśli w zadaniu z parametrem widzisz warunek na sumę kwadratów pierwiastków $x_1^2 + x_2^2 = 8$, to bezpośrednie liczenie pierwiastków z wzoru z pierwiastkiem z wyróżnika $\Delta$ prowadzi do plątaniny ułamków, podczas gdy wzory Viète'a rozwiązują problem w czterech przejrzystych wierszach. Zanim przejdziesz do przykładów, spójrz na mapę czterech głównych bloków pierwszej części powtórki.

| Blok tematyczny | Sygnał w treści zadania | Główne narzędzie | Typowa pułapka maturalna |
|---|---|---|---|
| **Reszty, logarytmy i sześciany** | Reszta z dzielenia, różne podstawy logarytmów, wyrażenia z $a^3 \pm b^3$ lub $(a \pm b)^3$ | Zapis $n = dk + r$, zamiana podstawy $\log_a b = \frac{\log_c b}{\log_c a}$, wzory na sześciany | Pomylenie znaku w czynniku $a^2 \mp ab + b^2$ lub wstawienie podwojonego iloczynu $2ab$ zamiast $ab$ |
| **Parametr, wielomiany i nierówności** | Liczba rozwiązań zależna od $m$, warunki na $x_1, x_2$, reszta z dzielenia $W(x)$ przez $x - a$, ułamek z niewiadomą w mianowniku | Analiza przypadku $a(m) = 0$, znak $\Delta$ i wzory Viète'a, twierdzenie Bézouta, wspólny mianownik i iloczyn $P(x)Q(x)$ | Użycie wzorów Viète'a bez sprawdzenia $\Delta > 0$ lub mnożenie nierówności wymiernej przez mianownik o nieznanym znaku |
| **Ciągi, granice i szereg geometryczny** | Monotoniczność $(a_n)$, $\lim_{n \to \infty}$, $\lim_{x \to x_0^\pm}$, nieskończona suma $a_1 + a_1 q + \dots$ | Różnica $a_{n+1} - a_n$, dzielenie przez najwyższą potęgę $n$, rozkład symbolu $\left[\frac{0}{0}\right]$, warunek $\lvert q \rvert < 1$ | Wstawienie ilorazu $q$ do wzoru $S = \frac{a_1}{1 - q}$ bez kontroli warunku zbieżności $\lvert q \rvert < 1$ |
| **Pochodna, styczna i optymalizacja** | Prędkość chwilowa, równanie stycznej, przedziały monotoniczności, największa lub najmniejsza wartość | Reguły różniczkowania (potęga, iloczyn, iloraz, funkcja złożona), znak $f'(x)$ w dziedzinie modelu | Zakończenie optymalizacji na równaniu $f'(x) = 0$ bez zbadania zmiany znaku pochodnej i dziedziny |

```recap
title: 'Przypomnienie 1: Fundamenty algebry z poziomu podstawowego'
prompt: 'Jeśli chcesz odświeżyć bazowe reguły dla logarytmów, nierówności kwadratowych i dziedziny wyrażeń wymiernych, wybierz odpowiednią kartę.'
tabs:
  - label: 'Prawa działań na logarytmach'
    text: 'Dla dodatnich liczb $x, y$ oraz podstawy $a > 0$, $a \neq 1$ zachodzą wzory: $\log_a(xy) = \log_a x + \log_a y$, $\log_a\frac{x}{y} = \log_a x - \log_a y$ oraz $\log_a(x^r) = r\log_a x$. Wszystkie te wzory działają jednak dopiero wtedy, gdy oba logarytmy mają **tę samą podstawę**.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: 'Wróć do praw działań na logarytmach'
  - label: 'Nierówności kwadratowe'
    text: 'Rozwiązując nierówność $ax^2 + bx + c > 0$, wyznaczamy miejsca zerowe trójmianu kwadratowego, szkicujemy położenie ramion paraboli (w górę dla $a > 0$, w dół dla $a < 0$) i odczytujemy przedziały z odpowiednim znakiem wartości.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: 'Wróć do nierówności kwadratowych'
  - label: 'Równania wymierne i dziedzina'
    text: 'W każdym wyrażeniu wymiernym $\frac{P(x)}{Q(x)}$ pierwszym krokiem jest wyznaczenie dziedziny z warunku $Q(x) \neq 0$, ponieważ dzielenie przez zero nie istnieje w zbiorze liczb rzeczywistych.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: 'Wróć do równań wymiernych i dziedziny'
  - label: 'Jak to się łączy z dzisiejszą powtórką?'
    text: 'Na poziomie rozszerzonym prawa działań na logarytmach uzupełniamy o wzór na zamianę podstawy, rozwiązywanie nierówności kwadratowych staje się narzędziem do badania wyróżnika $\Delta(m)$ w zadaniach z parametrem, a dziedzina wyrażenia wymiernego chroni nas przed zgubieniem lub dodaniem fałszywych punktów w nierównościach wymiernych i granicach funkcji.'
```

```recap
title: 'Przypomnienie 2: Fundamenty ciągów i optymalizacji z poziomu podstawowego'
prompt: 'Druga zakładka łączy ciąg geometryczny i optymalizację kwadratową z granicami, szeregami i pochodną.'
tabs:
  - label: 'Ciąg geometryczny'
    text: 'W ciągu geometrycznym każdy kolejny wyraz powstaje przez pomnożenie poprzedniego przez stały iloraz $q$: $a_{n+1} = a_n \cdot q$. Suma $n$ pierwszych wyrazów dla $q \neq 1$ wynosi $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$, zaś dla $q = 1$ wszystkie wyrazy są równe $a_1$, więc $S_n = n \cdot a_1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-geometryczny
    linkLabel: 'Wróć do ciągu geometrycznego'
  - label: 'Optymalizacja kwadratowa'
    text: 'Gdy wielkość optymalizowana da się zapisać jako funkcję kwadratową $f(x) = ax^2 + bx + c$, wystarcza dziedzina i wierzchołek paraboli $p = -\frac{b}{2a}$. Ta metoda zawodzi jednak, gdy w modelu pojawi się trzecia potęga $x^3$ albo ułamek $\frac{1}{x}$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/optymalizacja-z-funkcja-kwadratowa
    linkLabel: 'Wróć do optymalizacji kwadratowej'
  - label: 'Jak to się łączy z granicami i pochodną?'
    text: 'Gdy liczba wyrazów $n$ dąży do nieskończoności i $\lvert q \rvert < 1$ (dla $a_1 \neq 0$), potęga $q^n$ dąży do zera, a skończona suma $S_n$ przechodzi w sumę szeregu geometrycznego $S = \frac{a_1}{1 - q}$. Z kolei pochodna $f''(x)$ uogólnia metodę wierzchołka paraboli na wielomiany wyższych stopni, funkcje wymierne i pierwiastkowe.'
```

## Blok 1: Reszty z dzielenia, zamiana podstawy logarytmu i wzory na sześciany

Zacznijmy od trzech narzędzi algebraicznych, które otwierają trudniejsze dowody i obliczenia. Po pierwsze, **dzielenie z resztą liczb całkowitych** pozwala podzielić cały nieskończony zbiór liczb całkowitych na skończoną liczbę klas. Jeśli dzielimy liczbę całkowitą $n$ przez $3$, to jedynymi możliwymi resztami są $0$, $1$ oraz $2$ – na przykład $14 = 3 \cdot 4 + 2$ ma resztę $2$, a każda liczba o reszcie $2$ przy dzieleniu przez $3$ ma postać $n = 3k + 2$ dla pewnej liczby całkowitej $k \in \mathbb{Z}$.

Po drugie, **wzory skróconego mnożenia trzeciego stopnia** pozwalają zarówno rozwijać sześciany dwumianów, jak i rozkładać sumę lub różnicę sześcianów na czynniki. Sprawdź ich działanie na małych liczbach, zanim użyjesz liter: $3^3 - 2^3 = 27 - 8 = 19$, a z drugiej strony $(3 - 2)(3^2 + 3 \cdot 2 + 2^2) = 1 \cdot (9 + 6 + 4) = 19$. Zwróć uwagę, dlaczego w nawiasie $(a^2 + ab + b^2)$ stoi iloczyn $ab$, a **nie** $2ab$: przy wymnażaniu $(a - b)(a^2 + ab + b^2)$ wyrazy $a^2 b$ i $-a^2 b$ oraz $ab^2$ i $-ab^2$ muszą się dokładnie wyzerować.

Po trzecie, **wzór na zamianę podstawy logarytmu** rozwiązuje ograniczenie podstawowych praw działań, które wymagają identycznej podstawy. Jak obliczyć $\log_4 8$, skoro $8$ nie jest całkowitą potęgą liczby $4$? Obie liczby ($4 = 2^2$ oraz $8 = 2^3$) są natomiast potęgami liczby $2$, więc mierzymy obie wspólną jednostką o podstawie $2$: $\log_4 8 = \frac{\log_2 8}{\log_2 4}$, czyli $\frac{3}{2}$.

```callout
kind: zapamietaj
title: 'Niezbędnik Bloku 1: trzy grupy wzorów bez potknięć w znakach'
text: |
  - **Sześciany dwumianu:** $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ oraz $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$.
  - **Różnica i suma sześcianów:** $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ oraz $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. Dla $b \neq 0$ trójmiany $a^2 \pm ab + b^2$ nie rozkładają się dalej nad $\mathbb{R}$, ponieważ ich wyróżnik względem zmiennej $a$ wynosi $\Delta = b^2 - 4b^2 = -3b^2 < 0$ (natomiast dla $b = 0$ trójmiany te redukują się do $a^2$).
  - **Zamiana podstawy logarytmu:** dla $a, b, c > 0$ oraz $a \neq 1$, $c \neq 1$ zachodzi $\log_a b = \frac{\log_c b}{\log_c a}$.
```

```scene
model: matematyka/reszty-zegar-modularny
title: 'Przypomnij i sprawdź: sześciany liczb 3k + 2 na zegarze 9'
caption: 'Zegar o $9$ godzinach – możliwe reszty z dzielenia przez $9$. Każdy skok to mnożenie przez $n$, więc kolejne godziny to reszty z $n$, $n^2$ i $n^3$. Liczbę $n$ postaci $3k + 2$ wybierasz przyciskami, wykładnik – suwakiem.'
height: 460
params: { tryb: potegi, d: 9, g: 2, n: 1 }
controls:
  - id: g
    label: 'Liczba n = 3k + 2'
    type: choice
    value: 2
    options: [{ value: 2, label: '2' }, { value: 5, label: '5' }, { value: 8, label: '8' }]
  - { id: n, label: 'Wykładnik', type: slider, min: 1, max: 3, step: 1, value: 1 }
steps:
  - title: 'Przypomnij: n = 3k + 2'
    text: 'Liczby $2, 5, 8, 11, 14, \dots$ dają przy dzieleniu przez $3$ resztę $2$. Na zegarze o $9$ godzinach każda z nich stoi na godzinie $2$, $5$ albo $8$ (np. $14 = 9 + 5$).'
    focus: zegar
    state: { g: 2, n: 1 }
  - title: Sześcian dwójki
    text: 'Skoki „razy $2$”: $2 \to 4 \to 8$, więc $2^3$ stoi na godzinie $8$. Jedna godzina dalej jest $0$: $2^3 + 1 = 9$ dzieli się przez $9$.'
    focus: cykl
    state: { g: 2, n: 3 }
  - title: 'Sprawdź: n = 5'
    text: '$5^2 = 25 = 9 \cdot 2 + 7$ stoi na godzinie $7$. Gdzie stanie $5^3$ i czy $5^3 + 1$ dzieli się przez $9$? Policz, zanim przejdziesz dalej.'
    state: { g: 5, n: 2 }
  - title: 'Odpowiedź: godzina 8'
    text: '$7 \cdot 5 = 35 = 9 \cdot 3 + 8$ – znowu godzina $8$, więc $5^3 + 1 = 126 = 9 \cdot 14$.'
    focus: wzor
    state: { g: 5, n: 3 }
  - title: 'Sprawdź: n = 8'
    text: '$8^2 = 64 = 9 \cdot 7 + 1$ stoi na godzinie $1$. Gdzie stanie $8^3$?'
    state: { g: 8, n: 2 }
  - title: 'Odpowiedź: trzy godziny, jeden wynik'
    text: '$1 \cdot 8 = 8$ – godzina $8$, a $8^3 + 1 = 513 = 9 \cdot 57$. Sześciany z wszystkich trzech godzin trafiają na $8$, więc $n^3 + 1$ trafia na $0$. Dowód dla każdego $k$ – w krokach 4–6 przykładu 1.'
    state: { g: 8, n: 3 }
parts:
  - id: zegar
    name: Zegar modulo 9
    text: 'Godziny $0, 1, \dots, 8$ – reszty z dzielenia przez $9$.'
  - id: cykl
    name: Skoki „razy n”
    text: 'Strzałki między resztami kolejnych potęg.'
  - id: wzor
    name: Rachunek
    text: 'Każda kolejna reszta to poprzednia reszta razy $n$, sprowadzona na tarczę.'
```

```derivation
title: 'Przykład 1: Logarytmy i podzielność'
intro: 'Oblicz dokładną wartość liczby $a = \log_8 27 \cdot \log_3 4 + \log_5 50 - \log_5 2$, a następnie uzasadnij, że jeśli liczba całkowita $n$ daje przy dzieleniu przez $3$ resztę $2$, to liczba $n^3 + 1$ jest podzielna przez $9$.'
parts:
  - label: 'a) wartość $a$'
    task: 'a = \log_8 27 \cdot \log_3 4 + \log_5 50 - \log_5 2'
    idea: 'Logarytm $\log_b c$ to wykładnik, do którego trzeba podnieść $b$, żeby dostać $c$. Iloczyn logarytmów o różnych podstawach upraszczamy wzorem na zmianę podstawy $\log_b c = \frac{\log_2 c}{\log_2 b}$ (podstawa $2$, bo $8$ i $4$ to potęgi dwójki), a różnicę logarytmów o tej samej podstawie – wzorem $\log_5 x - \log_5 y = \log_5 \frac{x}{y}$.'
    steps:
      - text: 'Zmieniamy podstawę obu logarytmów w iloczynie na $2$:'
        eq: '\log_8 27 \cdot \log_3 4 = \frac{\log_2 27}{\log_2 8} \cdot \frac{\log_2 4}{\log_2 3}'
        op: 'Obliczamy $\log_2 8 = 3$, $\log_2 4 = 2$ i rozpisujemy $\log_2 27 = 3\log_2 3$'
        why: '$2^3 = 8$ i $2^2 = 4$. Skoro $27 = 3^3$, to $\log_2 27 = 3\log_2 3$ – wykładnik wychodzi przed logarytm, bo logarytm „liczy” wykładniki. Potem $\log_2 3$ skraca się z mianownikiem; wolno, bo $\log_2 3 \neq 0$ (zerowy jest tylko $\log_2 1$).'
      - eq: '\frac{3\log_2 3}{3} \cdot \frac{2}{\log_2 3} = 2'
        op: 'Dokładamy różnicę logarytmów o podstawie $5$'
        why: 'Logarytm ilorazu to różnica logarytmów: dzieleniu liczb odpowiada odejmowanie wykładników. Iloraz $\frac{50}{2} = 25$ jest potęgą piątki.'
      - eq: 'a = 2 + \log_5 \frac{50}{2} = 2 + \log_5 25'
        op: 'Obliczamy $\log_5 25 = 2$'
        why: '$5^2 = 25$, więc piątkę trzeba podnieść do potęgi $2$.'
    final: 'a = 2 + 2 = 4'
  - label: 'b) podzielność $n^3 + 1$ przez $9$'
    task: 'n = 3k + 2 \implies 9 \mid n^3 + 1'
    idea: 'Liczba dająca przy dzieleniu przez $3$ resztę $2$ to wielokrotność trójki plus $2$: $n = 3k + 2$, $k \in \mathbb{Z}$. Zapis z literą $k$ obejmuje **wszystkie** takie liczby naraz, a nie tylko przykłady ($2$, $5$, $8$…). Podstawiamy go i pokazujemy, że $n^3 + 1$ to $9$ razy liczba całkowita.'
    steps:
      - eq: 'n^3 + 1 = (3k + 2)^3 + 1'
        op: 'Rozwijamy sześcian sumy'
        why: 'Ze wzoru $(u + v)^3 = u^3 + 3u^2 v + 3uv^2 + v^3$ dla $u = 3k$ i $v = 2$: $27k^3 + 3 \cdot 9k^2 \cdot 2 + 3 \cdot 3k \cdot 4 + 8$. Wyraz wolny $8$ razem z $+1$ da $9$.'
      - eq: 'n^3 + 1 = 27k^3 + 54k^2 + 36k + 8 + 1'
        op: 'Dodajemy $8 + 1 = 9$ i wyłączamy $9$ przed nawias'
        why: 'Współczynniki $27$, $54$, $36$ i $9$ dzielą się przez $9$, więc z rozdzielności czytanej od tyłu wyłączamy wspólny czynnik $9$.'
    final: 'n^3 + 1 = 9(3k^3 + 6k^2 + 4k + 1)'
result: 'Wartość wyrażenia logarytmicznego to $a = 4$. Skoro $k$ jest liczbą całkowitą, to $3k^3 + 6k^2 + 4k + 1$ też jest liczbą całkowitą, więc $n^3 + 1$ jest wielokrotnością $9$ dla każdego $n = 3k + 2$ ($k \in \mathbb{Z}$).'
```

## Blok 2: Równania z parametrem, wzory Viète'a, twierdzenie Bézouta i nierówności

W równaniach kwadratowych z parametrem najgroźniejszy błąd polega na mechanicznym podstawieniu wzorów Viète'a bez sprawdzenia, czy pierwiastki rzeczywiste w ogóle istnieją. Przekonaj się na prostym przykładzie: w równaniu $x^2 + 1 = 0$ iloraz $\frac{c}{a} = \frac{1}{1} = 1$ jest dodatni, a mimo to równanie nie ma **żadnych** pierwiastków rzeczywistych, ponieważ jego wyróżnik wynosi $\Delta = 0^2 - 4 \cdot 1 \cdot 1 = -4 < 0$. Wzory Viète'a opisują relacje między pierwiastkami rzeczywistymi dopiero po zagwarantowaniu odpowiedniego znaku wyróżnika $\Delta$.

Podobna dyscyplina obowiązuje w pracy z wielomianami i nierównościami wymiernymi. **Twierdzenie o reszcie** mówi, że reszta z dzielenia wielomianu $W(x)$ przez dwumian $x - a$ jest dokładnie równa wartości $W(a)$, zaś **twierdzenie Bézouta** jest jego szczególnym przypadkiem: dwumian $x - a$ dzieli wielomian $W(x)$ bez reszty wtedy i tylko wtedy, gdy $W(a) = 0$. Z kolei w nierówności wymiernej $\frac{P(x)}{Q(x)} \le 0$ **nie wolno** mnożyć obu stron przez mianownik $Q(x)$, bo dla części argumentów $Q(x)$ jest dodatni, a dla części ujemny (co odwraca znak nierówności). Zamiast tego wyznaczamy dziedzinę $Q(x) \neq 0$ i korzystamy z faktu, że w dziedzinie $Q(x) \neq 0$ iloraz $\frac{P(x)}{Q(x)}$ ma zawsze taki sam znak jak iloczyn $P(x) \cdot Q(x)$.

```callout
kind: uwaga
title: 'Trzy kontrolki bezpieczeństwa w Bloku 2'
text: |
  1. **Współczynnik przy $x^2$ z parametrem:** jeśli w równaniu $a(m)x^2 + b(m)x + c(m) = 0$ parametr występuje przy $x^2$, najpierw rozpatrz osobno przypadek liniowy $a(m) = 0$, a warunek na dwa pierwiastki zawsze zacznij od $a(m) \neq 0$.
  2. **Kolejność w zadaniu ze wzorami Viète'a:** najpierw dziedzina parametru (np. $a \neq 0$ i $\Delta > 0$ dla dwóch **różnych** pierwiastków, albo $\Delta \ge 0$ dla dwóch niekoniecznie różnych), dopiero potem warunek algebraiczny na $x_1$ i $x_2$.
  3. **Nierówność wymierna:** przenoś wszystko na jedną stronę, sprowadź do wspólnego mianownika (np. $\frac{P(x)}{Q(x)} \le 0$ albo $\frac{P(x)}{Q(x)} > 0$), a w odpowiedzi bezwzględnie wyklucz miejsca zerowe mianownika $Q(x)$.
```

```scene
model: matematyka/parabola-z-parametrem-viete
title: 'Przypomnij i sprawdź: parametr przesuwa parabolę'
caption: 'Rodzina parabol $y = x^2 - 2mx + m + 2$ z przykładu 2. Przesuwaj $m$ suwakiem albo po osi $m$ pod wykresem i patrz na wyróżnik, wzory Viète''a i liczbę miejsc zerowych. W krokach „Sprawdź” odpowiedz, zanim przejdziesz dalej.'
height: 480
params: { rownanie: 'x2-2mx+m+2', viete: true, pasek: liczba, od: -3, do: 4, xmax: 8, ymax: 12, odpowiedz: true }
controls:
  - { id: m, label: Parametr m, type: slider, min: -3, max: 4, step: 0.5, value: 3 }
steps:
  - title: 'm = 3: dwa pierwiastki, ale nie te'
    text: 'Dla $m = 3$: $y = x^2 - 6x + 5$, $\Delta = 16 > 0$, pierwiastki $1$ i $5$. Suma $6$, iloczyn $5$, więc $x_1^2 + x_2^2 = 36 - 10 = 26$, a miało być $8$.'
    focus: viete
    state: { m: 3, odpowiedz: true }
  - title: 'm = 0: wzory bez pierwiastków'
    text: 'Dla $m = 0$: $y = x^2 + 2$. Wzory Viète''a dałyby sumę $0$ i iloczyn $2$, ale parabola wisi nad osią: $\Delta = -8 < 0$, pierwiastków rzeczywistych nie ma. Dlatego najpierw warunek $\Delta > 0$.'
    focus: delta
    state: { m: 0, odpowiedz: true }
  - title: 'Sprawdź: kiedy dwa różne pierwiastki?'
    text: 'Oś $m$ pod wykresem jest teraz pusta. Przesuwaj $m$ i patrz, kiedy parabola przecina oś $x$ dwa razy. Odpowiedz, zanim przejdziesz dalej.'
    state: { m: 0, odpowiedz: false }
  - title: Odpowiedź
    text: '$\Delta = 4m^2 - 4m - 8 = 4(m + 1)(m - 2) > 0$, czyli $m \in (-\infty;\; -1) \cup (2;\; +\infty)$. W $m = -1$ i $m = 2$ parabola tylko dotyka osi.'
    focus: os-parametru
    state: { m: 3, odpowiedz: true }
  - title: 'Sprawdź: kandydaci −3/2 i 2'
    text: 'Z warunku $x_1^2 + x_2^2 = 8$ wychodzą kandydaci $m = -\frac{3}{2}$ i $m = 2$. Który odpada i dlaczego? Odpowiedz, zanim przejdziesz dalej.'
    state: { m: 0, odpowiedz: false }
  - title: 'Odpowiedź: m = 2 odpada'
    text: 'Dla $m = 2$: $y = x^2 - 4x + 4 = (x - 2)^2$ tylko dotyka osi, bo $\Delta = 0$ – jeden pierwiastek podwójny, a zadanie wymaga dwóch różnych.'
    focus: werdykt
    state: { m: 2, odpowiedz: true }
  - title: 'm = −3/2 spełnia wszystko'
    text: 'Dla $m = -\frac{3}{2}$: $y = x^2 + 3x + \frac{1}{2}$, $\Delta = 7 > 0$. Suma $-3$, iloczyn $\frac{1}{2}$, więc $x_1^2 + x_2^2 = 9 - 1 = 8$.'
    focus: viete
    state: { m: -1.5, odpowiedz: true }
parts:
  - id: wykres
    name: Parabola dla wybranego m
    text: 'Wykres lewej strony równania $x^2 - 2mx + m + 2 = 0$.'
  - id: pierwiastki
    name: Pierwiastki
    text: 'Miejsca zerowe – rozwiązania równania.'
  - id: delta
    name: Wyróżnik
    text: 'Jego znak mówi, czy wzory Viète''a opisują prawdziwe pierwiastki rzeczywiste.'
  - id: viete
    name: Suma i iloczyn
    text: '$-\frac{b}{a}$ i $\frac{c}{a}$; przekreślone, gdy $\Delta < 0$.'
  - id: werdykt
    name: Wniosek
    text: 'Liczba i znaki pierwiastków.'
  - id: os-parametru
    name: Oś parametru m
    text: 'Kolor punktu osi to liczba rozwiązań dla danego $m$.'
```

```derivation
title: 'Przykład 2: Parametr i wzory Viète''a z pułapką brzegową'
intro: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie $x^2 - 2mx + m + 2 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1, x_2$ spełniające warunek $x_1^2 + x_2^2 = 8$.'
idea: 'Zadanie z parametrem rozbijamy na warunki: każdy rozwiązujemy osobno, a odpowiedzią jest część wspólna wyników. Współczynnik przy $x^2$ to $1 \neq 0$, więc równanie jest kwadratowe dla każdego $m$.'
parts:
  - label: 'a) dwa różne pierwiastki: $\Delta > 0$'
    task: '\Delta = b^2 - 4ac > 0'
    idea: 'Dwa różne pierwiastki rzeczywiste są wtedy, gdy wyróżnik jest dodatni – parabola przecina oś $Ox$ w dwóch punktach.'
    steps:
      - eq: '(-2m)^2 - 4 \cdot 1 \cdot (m + 2) > 0'
        op: 'Rozwijamy'
        why: '$(-2m)^2 = 4m^2$ – kwadrat jest dodatni niezależnie od znaku $m$. Minus przed $4(m + 2)$ zmienia znaki obu składników.'
      - eq: '4m^2 - 4m - 8 > 0'
        op: 'Dzielimy obie strony przez $4$'
        why: 'Dzielenie przez liczbę **dodatnią** nie zmienia kierunku nierówności (przy ujemnej trzeba by go odwrócić).'
      - eq: 'm^2 - m - 2 > 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Liczby $-1$ i $2$ mają sumę $1$ i iloczyn $-2$, więc $m^2 - m - 2 = (m + 1)(m - 2)$.'
      - eq: '(m + 1)(m - 2) > 0'
        op: 'Odczytujemy znak z paraboli'
        why: 'Parabola ma ramiona w górę i miejsca zerowe $-1$ i $2$, więc leży nad osią na zewnątrz przedziału między pierwiastkami.'
    final: 'm \in (-\infty,\; -1) \cup (2,\; +\infty)'
  - label: 'b) warunek $x_1^2 + x_2^2 = 8$'
    task: 'x_1^2 + x_2^2 = 8'
    idea: 'Pierwiastków nie liczymy – wzory Viète''a dają od razu ich sumę $x_1 + x_2 = -\frac{b}{a}$ i iloczyn $x_1 x_2 = \frac{c}{a}$. Sumę kwadratów wyrażamy przez nie tożsamością $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$.'
    steps:
      - text: 'Ze wzorów Viète''a dla $a = 1$, $b = -2m$, $c = m + 2$:'
        eq: 'x_1 + x_2 = 2m \qquad \text{oraz} \qquad x_1 x_2 = m + 2'
        op: 'Wstawiamy do tożsamości $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$'
        why: 'Z rozwinięcia $(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$ wynika, że po odjęciu $2x_1 x_2$ zostaje dokładnie $x_1^2 + x_2^2$.'
      - eq: '(2m)^2 - 2(m + 2) = 8'
        op: 'Rozwijamy i przenosimy $8$ na lewą stronę'
        why: '$(2m)^2 = 4m^2$, a $-2(m + 2) = -2m - 4$. Odjęcie $8$ od obu stron zachowuje równość: $-4 - 8 = -12$.'
      - eq: '4m^2 - 2m - 12 = 0'
        op: 'Dzielimy obie strony przez $2$'
      - eq: '2m^2 - m - 6 = 0'
        op: 'Liczymy wyróżnik i pierwiastki'
        why: '$\Delta_m = (-1)^2 - 4 \cdot 2 \cdot (-6) = 49$, $\sqrt{49} = 7$, więc $m = \frac{1 \pm 7}{4}$: $m_1 = \frac{1 - 7}{4}$, $m_2 = \frac{1 + 7}{4}$.'
    final: 'm_1 = -\frac{3}{2} \qquad \text{lub} \qquad m_2 = 2'
  - label: 'c) oba warunki naraz'
    idea: 'Wzory Viète''a „działają” nawet wtedy, gdy równanie nie ma dwóch różnych pierwiastków – dlatego kandydatów z b) trzeba sprawdzić warunkiem z a).'
    steps:
      - eq: '-\frac{3}{2} \in (-\infty,\; -1), \qquad 2 \notin (-\infty,\; -1) \cup (2,\; +\infty)'
        op: 'Odrzucamy $m = 2$'
        why: 'Dla $m = 2$ wyróżnik jest równy $0$: równanie $x^2 - 4x + 4 = 0$ ma tylko jeden pierwiastek podwójny $x_0 = 2$ zamiast dwóch różnych – to pułapka brzegowa.'
    final: 'm = -\frac{3}{2}'
```

## Blok 3: Monotoniczność ciągów, granice ciągów i funkcji oraz szereg geometryczny

Przejdźmy do procesów nieskończonych. W analizie ciągów pamiętaj o dwóch podstawowych granicach, które budują niemal wszystkie zadania maturalne: $\lim_{n \to \infty} \frac{1}{n} = 0$ oraz $\lim_{n \to \infty} \sqrt[n]{a} = 1$ dla każdej stałej dodatniej $a > 0$. Dlaczego $\sqrt[n]{5}$ dąży do $1$, a nie do $0$? Sprawdź liczbowo: $\sqrt[10]{5} \approx 1{,}17$, $\sqrt[100]{5} \approx 1{,}016$, a dla coraz większego stopnia pierwiastka liczba ta zbiega od góry do jedynki, nigdy nie spadając poniżej $1$.

```scene
model: matematyka/szereg-geometryczny-kwadrat
title: 'Przypomnij i sprawdź: marsz ku ścianie'
caption: 'Sumy częściowe szeregu $1 + q + q^2 + \dots$: fioletowe punkty to droga przebyta po kolejnych krokach, niebieskie strzałki – same kroki. Przerywana linia to suma $S = \frac{1}{1 - q}$, rysowana tylko dla $\lvert q \rvert < 1$. Pod spodem oś ilorazu $q$. Strzałka przy brzegu – suma poza rysunkiem.'
height: 470
params: { tryb: szereg, a1: 1, ile: 12, ymin: -0.6, ymax: 2.6 }
controls:
  - { id: q, label: 'Iloraz q', type: slider, min: -2, max: 2, step: 0.05, value: 0.5 }
steps:
  - title: 'Przypomnij: krok 1 m, potem połowa'
    text: 'Kroki $1$, $\frac{1}{2}$, $\frac{1}{4}$, … m: przebyta droga $1$; $1{,}5$; $1{,}75$; … zbliża się do ściany w odległości $S = \frac{1}{1 - \frac{1}{2}} = 2$ m, ale nigdy jej nie mija.'
    focus: sumy
    state: { q: 0.5 }
  - title: 'Sprawdź: q = −1/2'
    text: 'Krok do przodu, pół kroku w tył, ćwierć kroku do przodu… Czy ten szereg jest zbieżny, a jeśli tak – ile wynosi jego suma? Policz, zanim przejdziesz dalej.'
    state: { q: 0.5 }
  - title: 'Odpowiedź: 2/3'
    text: '$\lvert -\frac{1}{2} \rvert < 1$, więc $S = \frac{1}{1 + \frac{1}{2}} = \frac{2}{3}$. Sumy skaczą raz nad, raz pod linią $S$ i zbliżają się do niej z obu stron.'
    focus: skladniki
    state: { q: -0.5 }
  - title: 'Sprawdź: 1 + 2 + 4 + 8 + …'
    text: 'Co da wzór $\frac{a_1}{1 - q}$ dla $q = 2$ i czy wolno go tu użyć?'
    state: { q: -0.5 }
  - title: 'Odpowiedź: rozbieżny'
    text: '$\lvert q \rvert = 2 \ge 1$ – kroki rosną, sumy uciekają poza rysunek. Wzór dałby $\frac{1}{1 - 2} = -1$, czyli ujemną „sumę” samych liczb dodatnich. Warunek $\lvert q \rvert < 1$ jest częścią rozwiązania.'
    focus: przedzial
    state: { q: 2 }
  - title: Twoja kolej
    text: 'Przesuwaj $q$. Przy każdym położeniu najpierw sprawdź na osi ilorazu, czy $q$ leży w przedziale $(-1;\; 1)$, a dopiero potem odczytaj sumę.'
    state: { q: 0.25 }
parts:
  - id: sumy
    name: Sumy częściowe
    text: 'Punkt nad numerem $n$ to droga po $n$ krokach – suma pierwszych $n$ składników.'
  - id: skladniki
    name: Kroki (składniki)
    text: 'Strzałka od $S_{n-1}$ do $S_n$; przy ujemnym $q$ zmienia kierunek.'
  - id: granica
    name: Suma szeregu
    text: 'Linia $S = \frac{a_1}{1 - q}$ – tylko dla $\lvert q \rvert < 1$.'
  - id: przedzial
    name: Oś ilorazu
    text: 'Przedział zbieżności $(-1;\; 1)$; trójkąt pokazuje bieżące $q$.'
```

Przy **szeregu geometrycznym** $\sum_{n=1}^{\infty} a_1 q^{n-1}$ wyobraź sobie marsz ku ścianie oddalonej o $2\ \text{m}$: najpierw robisz krok długości $1\ \text{m}$, potem $\frac{1}{2}\ \text{m}$, potem $\frac{1}{4}\ \text{m}$ – suma nieskończenie wielu dodatnich kroków jest skończona i równa $2\ \text{m}$, bo iloraz $q = \frac{1}{2}$ spełnia $\lvert q \rvert < 1$. Jeśli jednak ktoś użyje wzoru $S = \frac{a_1}{1 - q}$ dla szeregu $1 + 2 + 4 + 8 + \dots$ ($q = 2$), otrzyma absurdalny wynik $\frac{1}{1 - 2} = -1$ dla sumy samych liczb dodatnich! Stąd żelazna zasada: **dla $a_1 \neq 0$ warunek $\lvert q \rvert < 1$ jest częścią rozwiązania, nie ozdobą** (natomiast dla $a_1 = 0$ wszystkie wyrazy są równe zero i suma wynosi $0$).

W **granicach funkcji** kluczowe jest rozróżnienie dwóch zachowań w punkcie wyrzuconym z dziedziny:
- symbol nieoznaczony $\left[\frac{0}{0}\right]$ oznacza wspólny czynnik $(x - x_0)$ w liczniku i mianowniku, który po rozkładzie na czynniki skraca się w sąsiedztwie punktu $x_0$ i daje skończoną granicę;
- symbol $\left[\frac{c}{0}\right]$ dla $c \neq 0$ wymaga obliczenia **granic jednostronnych** ($x \to x_0^-$ oraz $x \to x_0^+$), aby ustalić, czy mianownik dąży do zera przez wartości ujemne ($0^-$), czy dodatnie ($0^+$).

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: 'Przypomnij sobie w obrazie: dziura czy asymptota?'
caption: 'Dwie funkcje z Przykładu 3. Zbliżaj punkt do miejsca zerowego mianownika z obu stron i sprawdź, co robi wykres.'
height: 460
markers: false
params: { tryb: granica, f: powt-dziura }
controls:
  - { id: h, label: 'x − x₀ (ujemne = z lewej)', type: slider, min: -1, max: 1, step: 0.01, value: -0.5 }
  - id: f
    label: Funkcja
    type: choice
    value: powt-dziura
    options: [{ value: powt-dziura, label: '(x³ − 8) / (x² − 4)' }, { value: powt-asymptota, label: '(x + 1) / (x − 3)' }]
  - { id: poziomy, label: Pokaż granice jednostronne, type: toggle, value: false }
steps:
  - title: 'Symbol 0/0 w punkcie 2'
    text: 'Dla $x = 2$ licznik i mianownik są równe zeru – na wykresie jest puste kółko. Do jakiej wysokości zmierzają punkty z obu stron? Przesuń suwak, zanim przejdziesz dalej.'
    state: { f: powt-dziura, h: -0.5, poziomy: false }
  - title: Granica skończona
    text: 'Do $3$: po skróceniu czynnika $(x - 2)$ zostaje $\frac{x^2 + 2x + 4}{x + 2}$, a to dla $x = 2$ daje $\frac{12}{4}$. Symbol $\frac{0}{0}$ oznaczał tu dziurę, nie asymptotę.'
    state: { f: powt-dziura, h: 0.01, poziomy: true }
  - title: 'Liczba różna od zera przez zero'
    text: 'W funkcji $\frac{x + 1}{x - 3}$ przy $x \to 3$ licznik zmierza do $4$, a mianownik do $0$. Jaki znak ma mianownik z lewej strony trójki? Dokąd ucieknie wykres?'
    state: { f: powt-asymptota, h: -0.5, poziomy: false }
  - title: Dwie granice jednostronne
    text: 'Z lewej $x - 3 < 0$, więc $\left[\frac{4}{0^-}\right] = -\infty$; z prawej $+\infty$. Granice jednostronne są różne, więc granica obustronna nie istnieje.'
    state: { f: powt-asymptota, h: -0.05, poziomy: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Puste kółko oznacza dziurę; gałęzie uciekające w górę i w dół – asymptotę pionową.'
  - id: punkt-graniczny
    name: Miejsce zerowe mianownika
    text: 'Punkt spoza dziedziny, w którym badamy granicę.'
  - id: punkt-ruchomy
    name: Punkt na wykresie
    text: 'Można go przeciągać w stronę punktu spoza dziedziny.'
  - id: odczyt
    name: Odczyt
    text: 'Argument, wartość i granice jednostronne.'
```

```derivation
title: 'Przykład 3: Granica zero przez zero i granice jednostronne'
intro: 'Oblicz granicę $\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4}$, a następnie zbadaj granice jednostronne funkcji $g(x) = \frac{x + 1}{x - 3}$ w punkcie $x_0 = 3$ i rozstrzygnij, czy istnieje granica obustronna $\lim_{x \to 3} g(x)$.'
parts:
  - label: 'a) granica w punkcie $2$'
    task: '\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4}'
    idea: 'Dla $x = 2$ licznik daje $2^3 - 8 = 0$, a mianownik $2^2 - 4 = 0$ – symbol $\left[\frac{0}{0}\right]$. Skoro oba wielomiany zerują się w $2$, oba mają czynnik $(x - 2)$: rozkładamy je wzorami skróconego mnożenia i skracamy.'
    steps:
      - eq: '\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4}'
        op: 'Rozkładamy licznik i mianownik na czynniki'
        why: 'Różnica sześcianów: $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$. Różnica kwadratów: $x^2 - 2^2 = (x - 2)(x + 2)$.'
      - eq: '\lim_{x \to 2} \frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)}'
        op: 'Skracamy $(x - 2)$'
        why: 'W granicy rozważamy tylko $x \neq 2$, więc $x - 2 \neq 0$ i wolno przez nie dzielić.'
      - eq: '\lim_{x \to 2} \frac{x^2 + 2x + 4}{x + 2}'
        op: 'Podstawiamy $x = 2$'
        why: 'Mianownik dąży do $4 \neq 0$, więc symbol nieoznaczony zniknął i granicę liczymy przez podstawienie.'
      - eq: '\frac{4 + 4 + 4}{2 + 2} = \frac{12}{4}'
    final: '\lim_{x \to 2} \frac{x^3 - 8}{x^2 - 4} = 3'
  - label: 'b) $g$ z lewej: $x \to 3^-$'
    task: '\lim_{x \to 3^-} \frac{x + 1}{x - 3}'
    idea: 'Licznik dąży do $4$, a mianownik do $0$. Dzielenie przez coraz mniejszą liczbę daje coraz większy wynik, a znak zależy od znaku mianownika – inny po obu stronach liczby $3$.'
    steps:
      - text: 'Dla $x < 3$ mianownik jest ujemny i zbliża się do zera: $x - 3 \to 0^-$.'
        eq: '\lim_{x \to 3^-} \frac{x + 1}{x - 3} = \left[\frac{4}{0^-}\right]'
        op: 'Liczba dodatnia przez bardzo małą ujemną'
        why: 'Plus przez minus daje minus, a wartość bezwzględna rośnie bez ograniczeń. Na przykład dla $x = 2{,}99$: $\frac{3{,}99}{-0{,}01} = -399$.'
    final: '\lim_{x \to 3^-} g(x) = -\infty'
  - label: 'c) $g$ z prawej: $x \to 3^+$'
    task: '\lim_{x \to 3^+} \frac{x + 1}{x - 3}'
    steps:
      - text: 'Dla $x > 3$ mianownik jest dodatni i zbliża się do zera: $x - 3 \to 0^+$.'
        eq: '\lim_{x \to 3^+} \frac{x + 1}{x - 3} = \left[\frac{4}{0^+}\right]'
        op: 'Liczba dodatnia przez bardzo małą dodatnią'
        why: 'Iloraz jest dodatni i rośnie bez ograniczeń. Na przykład dla $x = 3{,}01$: $\frac{4{,}01}{0{,}01} = 401$.'
    final: '\lim_{x \to 3^+} g(x) = +\infty'
result: 'Granice jednostronne funkcji $g$ w punkcie $x_0 = 3$ są różne ($-\infty \neq +\infty$), więc granica obustronna $\lim_{x \to 3} g(x)$ nie istnieje.'
```

## Blok 4: Pochodna, reguły różniczkowania, styczna, monotoniczność i optymalizacja

Pochodna łączy dwa intuicyjne obrazy: w fizyce pochodna położenia po czasie $s'(t_0)$ to **prędkość chwilowa** (granica prędkości średniej $\frac{s(t_0 + h) - s(t_0)}{h}$ przy $h \to 0$), a w geometrii pochodna $f'(x_0)$ to **współczynnik kierunkowy stycznej** do wykresu funkcji $f$ w punkcie $(x_0, f(x_0))$. Z tej interpretacji natychmiast wynika równanie stycznej:

$$
y - f(x_0) = f'(x_0)(x - x_0)
$$

oraz sens badania monotoniczności: tam, gdzie styczna wznosi się w górę ($f'(x) > 0$), funkcja rośnie; tam, gdzie styczna opada w dół ($f'(x) < 0$), funkcja maleje. Aby sprawnie obliczać pochodne na maturze, potrzebujesz pięciu reguł:
1. **Funkcja potęgowa o wykładniku rzeczywistym:** $(x^\alpha)' = \alpha x^{\alpha - 1}$ w odpowiedniej dziedzinie różniczkowalności (np. dla $\sqrt{x} = x^{\frac{1}{2}}$ przy $x > 0$ dostajemy $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$, a dla $\frac{1}{x} = x^{-1}$ przy $x \neq 0$ dostajemy $-\frac{1}{x^2}$).
2. **Suma i różnica:** $(f \pm g)' = f' \pm g'$ oraz stały czynnik $(c \cdot f)' = c \cdot f'$.
3. **Iloczyn:** $(f \cdot g)' = f' \cdot g + f \cdot g'$.
4. **Iloraz:** $\left(\frac{f}{g}\right)' = \frac{f' \cdot g - f \cdot g'}{g^2}$ dla $g(x) \neq 0$.
5. **Funkcja złożona:** $(f(g(x)))' = f'(g(x)) \cdot g'(x)$ – nigdy nie zapominaj o pomnożeniu przez pochodną wnętrza $g'(x)$!

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: 'Przypomnij sobie w obrazie: styczna, znak pochodnej, minimum'
caption: 'Funkcja z Przykładu 4, określona dla x > 0. Przesuwaj punkt po wykresie; kolor kawałka stycznej to znak pochodnej.'
height: 460
markers: false
params: { tryb: znak, f: powt }
controls:
  - { id: x, label: 'x – położenie punktu', type: slider, min: 0.5, max: 8, step: 0.05, value: 1 }
  - { id: rownanie, label: Pokaż całą styczną i jej równanie, type: toggle, value: false }
  - { id: ekstrema, label: Podpisz ekstremum, type: toggle, value: false }
steps:
  - title: Styczna w punkcie 1
    text: 'W punkcie $x_0 = 1$ wykres opada. Jakie nachylenie i jakie równanie ma styczna? Policz $f(1)$ oraz $f''(1)$, a potem przejdź dalej.'
    state: { x: 1, rownanie: false, ekstrema: false, pasek: false }
  - title: Sprawdź równanie
    text: '$f(1) = 5$ i $f''(1) = \frac{1 - 4}{1} = -3$, więc $y = -3(x - 1) + 5 = -3x + 8$.'
    state: { x: 1, rownanie: true, ekstrema: false, pasek: false }
  - title: Gdzie zmienia się kierunek?
    text: 'Dalej wykres się wznosi: $f''(4) = \frac{16 - 4}{16} = 0{,}75 > 0$. W którym miejscu pochodna zmienia znak i co to mówi o najmniejszej wartości?'
    state: { x: 4, rownanie: false, ekstrema: false, pasek: false }
  - title: Minimum w całej dziedzinie
    text: 'Dla $x = 2$ jest $f''(2) = 0$, a znak zmienia się z minusa na plus. Funkcja maleje w $(0, 2]$ i rośnie w $[2, +\infty)$, więc $f(2) = 4$ to jej najmniejsza wartość.'
    state: { x: 2, rownanie: false, ekstrema: true, pasek: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Jedna gałąź dla $x > 0$.'
  - id: punkt
    name: Punkt na wykresie
    text: 'Przeciągany punkt z kawałkiem stycznej.'
  - id: styczna
    name: Styczna
    text: 'Jej nachylenie to wartość pochodnej w punkcie styczności.'
  - id: pasek-znaku
    name: Pasek znaku pochodnej
    text: 'Minus na lewo od $2$, plus na prawo.'
  - id: odczyt
    name: Odczyt
    text: 'Wartość funkcji i pochodnej, a po włączeniu – równanie stycznej.'
```

```derivation
title: 'Przykład 4: Pochodna ilorazu, styczna, monotoniczność i minimum'
intro: 'Rozważmy funkcję $f(x) = \frac{x^2 + 4}{x}$ określoną w dziedzinie $x \in (0,\; +\infty)$. Wyznacz pochodną $f''(x)$, równanie stycznej do wykresu funkcji $f$ w punkcie o odciętej $x_0 = 1$, przedziały monotoniczności oraz najmniejszą wartość funkcji $f$ w tej dziedzinie.'
parts:
  - label: 'a) pochodna'
    task: 'f''(x) = \frac{u''v - uv''}{v^2}'
    idea: 'Reguła ilorazu: $\left(\frac{u}{v}\right)'' = \frac{u''v - uv''}{v^2}$. Tu $u = x^2 + 4$, więc $u'' = 2x$, oraz $v = x$, więc $v'' = 1$.'
    steps:
      - eq: 'f''(x) = \frac{2x \cdot x - (x^2 + 4) \cdot 1}{x^2}'
        op: 'Wymnażamy i redukujemy w liczniku'
        why: 'Minus przed nawiasem zmienia znaki obu składników: $2x^2 - x^2 - 4 = x^2 - 4$.'
    final: 'f''(x) = \frac{x^2 - 4}{x^2}'
  - label: 'b) styczna w $x_0 = 1$'
    task: 'y - f(x_0) = f''(x_0)(x - x_0)'
    idea: 'Styczna przechodzi przez punkt $(1, f(1))$ i ma nachylenie równe pochodnej $f''(1)$ – to równanie prostej przez dany punkt o danym współczynniku kierunkowym.'
    steps:
      - eq: 'f(1) = \frac{1^2 + 4}{1} = 5 \qquad \text{oraz} \qquad f''(1) = \frac{1^2 - 4}{1^2} = -3'
        op: 'Wstawiamy do równania stycznej'
      - eq: 'y - 5 = -3(x - 1)'
        op: 'Wymnażamy i dodajemy $5$ do obu stron'
        why: 'Z rozdzielności $-3(x - 1) = -3x + 3$; po dodaniu $5$ po obu stronach $3 + 5 = 8$.'
    final: 'y = -3x + 8'
  - label: 'c) monotoniczność'
    idea: 'Funkcja rośnie tam, gdzie pochodna jest dodatnia (styczne się wznoszą), a maleje tam, gdzie pochodna jest ujemna. Wystarczy zbadać znak pochodnej w dziedzinie $x > 0$.'
    steps:
      - text: 'Licznik pochodnej to różnica kwadratów: $x^2 - 4 = (x - 2)(x + 2)$.'
        eq: 'f''(x) = \frac{(x - 2)(x + 2)}{x^2}'
        op: 'Ustalamy znak pochodnej dla $x > 0$'
        why: 'Dla $x > 0$ mianownik $x^2$ i czynnik $x + 2$ są dodatnie, więc znak całej pochodnej to znak czynnika $(x - 2)$.'
      - eq: '\begin{aligned} f''(x) < 0 &\iff x \in (0,\; 2) \\ f''(x) = 0 &\iff x = 2 \\ f''(x) > 0 &\iff x \in (2,\; +\infty) \end{aligned}'
        op: 'Odczytujemy monotoniczność'
    final: 'f \text{ maleje w } (0,\; 2], \qquad f \text{ rośnie w } [2,\; +\infty)'
  - label: 'd) najmniejsza wartość'
    task: 'f(2)'
    idea: 'Funkcja maleje aż do $x = 2$, a potem już tylko rośnie, więc w $x = 2$ ma najmniejszą wartość w całej dziedzinie – nie tylko minimum lokalne.'
    steps:
      - eq: 'f(2) = \frac{2^2 + 4}{2} = \frac{8}{2}'
    final: 'f_{\min} = f(2) = 4'
result: 'Kontrola pochodnej innym sposobem: $f(x) = x + 4x^{-1}$, więc $f''(x) = 1 - 4x^{-2} = \frac{x^2 - 4}{x^2}$ – ten sam wynik.'
```

```match
title: 'Szybka diagnoza narzędzi z części pierwszej powtórki'
task: 'Połącz każdy problem egzaminacyjny z warunkiem, od którego należy rozpocząć rozwiązanie.'
pairs:
  - left: 'Reszta z dzielenia wielomianu $W(x)$ przez dwumian $x - a$'
    right: 'Obliczenie wartości $W(a)$ z twierdzenia o reszcie'
  - left: 'Zbieżność nieskończonego szeregu geometrycznego o ilorazie $q$ ($a_1 \neq 0$)'
    right: 'Sprawdzenie ostrej nierówności $\lvert q \rvert < 1$'
  - left: 'Dwa różne pierwiastki rzeczywiste trójmianu $ax^2 + bx + c = 0$ ($a \neq 0$)'
    right: 'Rozwiązanie warunku $\Delta > 0$ przed użyciem wzorów Viète''a'
  - left: 'Minimum lokalne funkcji różniczkowalnej w punkcie wewnętrznym $x_0$'
    right: 'Zerowanie się $f''(x_0) = 0$ oraz zmiana znaku pochodnej z ujemnego na dodatni'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce z pełnym zapisem założeń i wniosków (przeznacz ok. 20 minut łącznie), a następnie sprawdź każdy krok i schemat punktowania.

Zanim zaczniesz zadanie 1, przypomnij sobie na wężyku, jak mianownik zmienia rozwiązanie nierówności wymiernej.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: 'Przypomnij i sprawdź: nierówność wymierna na wężyku'
caption: 'Wężyk ilorazu $\frac{(x - 2)(x + 2)}{x + 1}$ (przykład z klasy II). Dla $x \neq -1$ iloraz ma ten sam znak co iloczyn licznika i mianownika, więc zmienia znak w zerach licznika i w zerze mianownika. Zero mianownika (przerywana linia) ma zawsze puste kółko. Wysokości łuków nie są w skali.'
height: 460
params: { tryb: znaki, przyklad: wymierna, nierownosc: brak, znak: '+' }
controls:
  - id: nierownosc
    label: Znak nierówności
    type: choice
    value: brak
    options: [{ value: brak, label: 'brak' }, { value: '≥', label: '≥ 0' }, { value: '>', label: '> 0' }, { value: '≤', label: '≤ 0' }, { value: '<', label: '< 0' }]
steps:
  - title: 'Przypomnij: iloraz ma znak iloczynu'
    text: 'Dla $x \neq -1$ iloraz $\frac{(x - 2)(x + 2)}{x + 1}$ ma ten sam znak co iloczyn $(x - 2)(x + 2)(x + 1)$. Wężyk przechodzi na drugą stronę osi w $-2$, w $-1$ i w $2$.'
    focus: wykres
    state: { nierownosc: brak }
  - title: 'Sprawdź: rozwiąż ≥ 0'
    text: 'Zapisz zbiór rozwiązań nierówności $\frac{(x - 2)(x + 2)}{x + 1} \ge 0$. Które końce przedziałów są domknięte? Odpowiedz, zanim przejdziesz dalej.'
    state: { nierownosc: brak }
  - title: Odpowiedź
    text: 'Nad osią: $(-2;\; -1)$ i $(2;\; +\infty)$. Zera licznika $-2$ i $2$ dołączamy (pełne kółka), a $-1$ – nie, bo tam ułamek nie istnieje: $x \in [-2;\; -1) \cup [2;\; +\infty)$.'
    focus: rozwiazanie
    state: { nierownosc: '≥' }
  - title: 'Sprawdź: a ≤ 0?'
    text: 'Ten sam ułamek, przeciwny znak nierówności. Zapisz zbiór rozwiązań, zanim przejdziesz dalej.'
    state: { nierownosc: '≥' }
  - title: Odpowiedź
    text: 'Pod osią: $(-\infty;\; -2)$ i $(-1;\; 2)$, do tego zera licznika: $x \in (-\infty;\; -2] \cup (-1;\; 2]$. Przy $-1$ kółko zostaje puste zawsze – niezależnie od znaku nierówności.'
    focus: rozwiazanie
    state: { nierownosc: '≤' }
parts:
  - id: wzor
    name: Nierówność wymierna
    text: 'Licznik i mianownik w postaci iloczynowej.'
  - id: wykres
    name: Wężyk ilorazu
    text: 'Schematyczny wykres: znaki i miejsca zerowe jak w ilorazie.'
  - id: asymptota
    name: Zero mianownika
    text: 'Tu iloraz nie istnieje – przerywana linia i puste kółko.'
  - id: pierwiastki
    name: Punkty krytyczne
    text: 'Zera licznika i mianownika.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Odcinki na osi i zapis zbioru.'
```

```reveal
title: 'Zadanie otwarte 1 (4 pkt): Twierdzenie Bézouta i nierówność wymierna'
prompt: 'Dany jest wielomian $W(x) = x^3 - 4x^2 + x + 6$. Wykaż za pomocą twierdzenia Bézouta, że liczba $2$ jest pierwiastkiem wielomianu $W(x)$, podziel $W(x)$ przez dwumian $x - 2$, rozłóż wielomian $W(x)$ na czynniki liniowe, a następnie rozwiąż nierówność wymierną $\frac{W(x)}{x - 1} \le 0$.'
hint: 'Oblicz $W(2)$, wykonaj dzielenie pisemne (lub wyłączanie czynnika przez grupowanie) przez $x - 2$, a w nierówności wymiernej zacznij od dziedziny $x \neq 1$ i zamień iloraz na iloczyn $(x + 1)(x - 1)(x - 2)(x - 3) \le 0$.'
parts:
  - label: 'a) pierwiastek $2$'
    task: 'W(2) = 0'
    idea: 'Twierdzenie Bézouta: liczba $r$ jest pierwiastkiem wielomianu $W$ dokładnie wtedy, gdy $W$ dzieli się przez $(x - r)$ bez reszty. Wystarczy sprawdzić, że $W(2) = 0$.'
    steps:
      - eq: 'W(2) = 2^3 - 4 \cdot 2^2 + 2 + 6 = 8 - 16 + 2 + 6'
    final: 'W(2) = 0'
  - label: 'b) dzielenie przez $x - 2$'
    task: '(x^3 - 4x^2 + x + 6) : (x - 2)'
    idea: 'Dzielimy jak liczby pisemnie: najwyższy wyraz reszty dzielimy przez $x$, wynik mnożymy przez $(x - 2)$, odejmujemy i powtarzamy – za każdym razem stopień reszty spada.'
    steps:
      - text: 'Pierwszy wyraz ilorazu: $x^3 : x = x^2$; odejmujemy $x^2(x - 2) = x^3 - 2x^2$:'
        eq: '(x^3 - 4x^2 + x + 6) - (x^3 - 2x^2) = -2x^2 + x + 6'
        op: 'Drugi wyraz ilorazu: $-2x^2 : x = -2x$; odejmujemy $-2x(x - 2)$'
        why: 'Dzielimy tylko najwyższy wyraz reszty – tak jak przy dzieleniu pisemnym liczb patrzymy na pierwsze cyfry.'
      - eq: '(-2x^2 + x + 6) - (-2x^2 + 4x) = -3x + 6'
        op: 'Trzeci wyraz ilorazu: $-3x : x = -3$; odejmujemy $-3(x - 2)$'
      - eq: '(-3x + 6) - (-3x + 6) = 0'
        op: 'Zbieramy wyrazy ilorazu $x^2 - 2x - 3$'
        why: 'Reszta $0$ potwierdza twierdzenie Bézouta: $W(x)$ dzieli się przez $x - 2$, czyli $W(x) = (x - 2) \cdot \text{iloraz}$.'
    final: 'W(x) = (x - 2)(x^2 - 2x - 3)'
  - label: 'c) rozkład na czynniki liniowe'
    task: 'x^2 - 2x - 3 = (x - x_1)(x - x_2)'
    idea: 'Trójmian o pierwiastkach $x_1$, $x_2$ i współczynniku $1$ przy $x^2$ ma postać $(x - x_1)(x - x_2)$ – każdy pierwiastek daje jeden czynnik.'
    steps:
      - eq: '\Delta = (-2)^2 - 4 \cdot 1 \cdot (-3) = 16'
        op: 'Liczymy pierwiastki ze wzoru $x = \frac{-b \pm \sqrt{\Delta}}{2a}$'
      - eq: 'x_1 = \frac{2 - 4}{2} = -1, \qquad x_2 = \frac{2 + 4}{2} = 3'
        op: 'Zapisujemy postać iloczynową całego $W(x)$'
        why: 'Pierwiastek $-1$ daje czynnik $(x - (-1)) = (x + 1)$, a pierwiastek $3$ – czynnik $(x - 3)$.'
    final: 'W(x) = (x + 1)(x - 2)(x - 3)'
  - label: 'd) nierówność $\frac{W(x)}{x - 1} \le 0$'
    task: '\frac{(x + 1)(x - 2)(x - 3)}{x - 1} \le 0'
    idea: 'Najpierw dziedzina: mianownik nie może być zerem, więc $x \neq 1$. Iloraz ma ten sam znak co iloczyn licznika i mianownika (przy dzieleniu i mnożeniu znaki łączą się tak samo), więc przechodzimy do nierówności wielomianowej.'
    steps:
      - eq: '(x + 1)(x - 1)(x - 2)(x - 3) \le 0, \qquad x \neq 1'
        op: 'Odczytujemy znaki z wykresu i dobieramy krańce'
        why: 'Miejsca zerowe $-1, 1, 2, 3$ są jednokrotne, a współczynnik przy $x^4$ jest dodatni: wykres przychodzi z góry z prawej strony i przy każdym pierwiastku zmienia znak – jest pod osią na $(-1, 1)$ i $(2, 3)$. Krańce $-1$, $2$, $3$ dołączamy, bo tam ułamek jest równy $0$, a liczbę $1$ wyrzucamy – zeruje mianownik.'
    final: 'x \in [-1,\; 1) \cup [2,\; 3]'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – wykazanie $W(2) = 0$ i powołanie się na twierdzenie Bézouta,
  - **1 pkt** – poprawne podzielenie $W(x)$ przez $x - 2$ i uzyskanie ilorazu $x^2 - 2x - 3$,
  - **1 pkt** – rozkład na czynniki liniowe $(x + 1)(x - 2)(x - 3)$ oraz wyznaczenie dziedziny $x \neq 1$,
  - **1 pkt** – poprawne rozwiązanie nierówności wymiernej i zapis $x \in [-1,\; 1) \cup [2,\; 3]$ z wykluczeniem liczby $1$.
```

```reveal
title: 'Zadanie otwarte 2 (4 pkt): Ciąg, granica i szereg geometryczny'
prompt: 'Dany jest ciąg o wyrazie ogólnym $a_n = \frac{2n - 1}{n + 1}$ dla $n \ge 1$. Wykaż, że ciąg $(a_n)$ jest rosnący, i oblicz jego granicę $g = \lim_{n \to \infty} a_n$. Następnie rozwiąż równanie $1 + (x - 1) + (x - 1)^2 + \dots = g$, którego lewa strona jest nieskończonym szeregiem geometrycznym.'
hint: 'Aby udowodnić monotoniczność ciągu $(a_n)$, policz różnicę $a_{n+1} - a_n$ na wspólnym mianowniku. Przy szeregu geometrycznym najpierw zapisz warunek zbieżności $\lvert x - 1 \rvert < 1$!'
parts:
  - label: 'a) ciąg jest rosnący'
    task: 'a_{n+1} - a_n > 0'
    idea: 'Ciąg jest rosnący, gdy każdy następny wyraz jest większy od poprzedniego, czyli $a_{n+1} - a_n > 0$ dla każdego $n \ge 1$. Liczymy tę różnicę na wspólnym mianowniku i badamy jej znak.'
    steps:
      - text: 'W miejsce $n$ wstawiamy $n + 1$: $a_{n+1} = \frac{2(n + 1) - 1}{(n + 1) + 1} = \frac{2n + 1}{n + 2}$.'
        eq: 'a_{n+1} - a_n = \frac{2n + 1}{n + 2} - \frac{2n - 1}{n + 1}'
        op: 'Sprowadzamy do wspólnego mianownika $(n + 2)(n + 1)$'
        why: 'Pierwszy ułamek rozszerzamy przez $(n + 1)$, drugi przez $(n + 2)$ – wartości się nie zmieniają, a mianowniki stają się równe.'
      - eq: 'a_{n+1} - a_n = \frac{(2n + 1)(n + 1) - (2n - 1)(n + 2)}{(n + 2)(n + 1)}'
        op: 'Wymnażamy nawiasy w liczniku'
        why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $(2n + 1)(n + 1) = 2n^2 + 3n + 1$ oraz $(2n - 1)(n + 2) = 2n^2 + 3n - 2$.'
      - eq: 'a_{n+1} - a_n = \frac{(2n^2 + 3n + 1) - (2n^2 + 3n - 2)}{(n + 2)(n + 1)}'
        op: 'Redukujemy wyrazy podobne i ustalamy znak'
        why: 'Minus przed nawiasem zmienia znaki: $2n^2 - 2n^2 = 0$, $3n - 3n = 0$, $1 - (-2) = 3$. Dla $n \ge 1$ oba czynniki mianownika są dodatnie, więc cały ułamek jest dodatni – ciąg jest rosnący.'
    final: 'a_{n+1} - a_n = \frac{3}{(n + 2)(n + 1)} > 0'
  - label: 'b) granica $g$'
    task: 'g = \lim_{n \to \infty} \frac{2n - 1}{n + 1}'
    idea: 'Licznik i mianownik rosną do nieskończoności – symbol $\left[\frac{\infty}{\infty}\right]$. Dzielimy oba przez najwyższą potęgę $n$ w mianowniku; ułamki $\frac{1}{n}$ dążą do zera.'
    steps:
      - text: 'Dzielimy licznik i mianownik przez $n$:'
        eq: 'g = \lim_{n \to \infty} \frac{2 - \frac{1}{n}}{1 + \frac{1}{n}}'
        op: 'Przechodzimy do granicy: $\frac{1}{n} \to 0$'
        why: 'Podzielenie licznika i mianownika przez to samo $n \neq 0$ nie zmienia ułamka. Gdy $n$ rośnie, $\frac{1}{n}$ maleje do zera (np. $\frac{1}{1\,000} = 0{,}001$).'
      - eq: 'g = \frac{2 - 0}{1 + 0}'
    final: 'g = 2'
  - label: 'c) równanie z szeregiem geometrycznym'
    task: '1 + (x - 1) + (x - 1)^2 + \dots = 2'
    idea: 'Nieskończony szereg geometryczny ma sumę tylko wtedy, gdy $\lvert q \rvert < 1$ – kolejne wyrazy maleją wtedy do zera – i wynosi ona $S = \frac{b_1}{1 - q}$. Tu $b_1 = 1$, $q = x - 1$, a prawa strona to $g = 2$.'
    steps:
      - text: 'Warunek zbieżności – odległość $x$ od $1$ mniejsza niż $1$:'
        eq: '\lvert x - 1 \rvert < 1 \iff x \in (0,\; 2)'
        op: 'Wstawiamy $b_1 = 1$ i $q = x - 1$ do wzoru $S = \frac{b_1}{1 - q}$'
        why: '$1 - q = 1 - (x - 1) = 2 - x$ – minus przed nawiasem zmienia znaki.'
      - eq: '\frac{1}{2 - x} = 2'
        op: 'Mnożymy obie strony przez $2 - x$'
        why: 'Wolno, bo w przedziale $(0,\; 2)$ liczba $2 - x$ jest dodatnia, więc różna od zera.'
      - eq: '1 = 4 - 2x'
        op: 'Dodajemy $2x$ i odejmujemy $1$ po obu stronach'
      - eq: '2x = 3'
        op: 'Dzielimy przez $2$ i sprawdzamy warunek zbieżności'
        why: '$\frac{3}{2} = 1{,}5$ leży w przedziale $(0,\; 2)$, więc szereg jest zbieżny i rozwiązanie jest dobre.'
    final: 'x = \frac{3}{2}'
result: 'Ciąg $(a_n)$ jest ściśle rosnący i ma granicę $g = 2$. Jedynym rozwiązaniem równania z szeregiem geometrycznym jest $x = \frac{3}{2}$.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – wyznaczenie $a_{n+1} - a_n = \frac{3}{(n + 2)(n + 1)} > 0$ i uzasadnienie, że ciąg $(a_n)$ jest rosnący,
  - **1 pkt** – obliczenie granicy $g = 2$,
  - **1 pkt** – jawne zapisanie i rozwiązanie warunku zbieżności $\lvert x - 1 \rvert < 1$, czyli $x \in (0,\; 2)$,
  - **1 pkt** – ułożenie równania $\frac{1}{2 - x} = 2$, wyznaczenie $x = \frac{3}{2}$ i sprawdzenie przynależności do przedziału $(0,\; 2)$.
```

```reveal
title: 'Zadanie otwarte 3 (4 pkt): Optymalizacja z pochodną iloczynu'
prompt: 'Z kwadratowego arkusza blachy o boku $12\ \text{dm}$ odcinamy w czterech narożnikach jednakowe kwadraty o boku $x$, a następnie zaginamy powstałe krawędzie pod kątem prostym do góry, tworząc otwarte od góry pudełko prostopadłościenne. Wyznacz długość $x$, dla której objętość pudełka $V(x)$ jest największa, oraz oblicz tę maksymalną objętość.'
hint: 'Po odcięciu kwadratów o boku $x$ z obu końców każdej krawędzi podstawa pudełka jest kwadratem o boku $12 - 2x$, a wysokość pudełka wynosi $x$. Pamiętaj o dziedzinie $x \in (0,\; 6)$ i sprawdzeniu znaku pochodnej $V''(x)$!'
idea: 'Schemat optymalizacji: model z dziedziną, pochodna, jej miejsca zerowe w dziedzinie i znak. Pochodną liczymy z reguły iloczynu $(uv)'' = u''v + uv''$ i pochodnej funkcji złożonej – dzięki temu od razu widać wspólny czynnik i wychodzi postać iloczynowa.'
steps:
  - label: 'Model'
    text: 'Bok dna to $12 - 2x$, a wysokość to $x$. Oba wymiary muszą być dodatnie: $x > 0$ i $12 - 2x > 0$.'
    eq: 'V(x) = x(12 - 2x)^2, \qquad x \in (0,\; 6)'
    op: 'Różniczkujemy z reguły iloczynu'
    why: 'Czynnik $u = x$ ma pochodną $1$. Czynnik $v = (12 - 2x)^2$ to funkcja złożona: pochodna zewnętrznego kwadratu, czyli $2(12 - 2x)$, razy pochodna wnętrza $12 - 2x$, czyli $-2$.'
  - label: 'Pochodna'
    eq: 'V''(x) = 1 \cdot (12 - 2x)^2 + x \cdot 2(12 - 2x) \cdot (-2)'
    op: 'Wyłączamy wspólny czynnik $(12 - 2x)$'
    why: 'W drugim składniku $x \cdot 2 \cdot (-2) = -4x$, więc po wyłączeniu $(12 - 2x)$ zostaje w nawiasie $(12 - 2x) - 4x = 12 - 6x$.'
  - eq: 'V''(x) = (12 - 2x)(12 - 6x)'
    op: 'Wyłączamy $2$ i $6$ i porządkujemy czynniki'
    why: '$12 - 2x = 2(6 - x)$ i $12 - 6x = 6(2 - x)$, a $(6 - x)(2 - x) = (x - 6)(x - 2)$, bo zmiana znaku w obu nawiasach to minus razy minus.'
  - eq: 'V''(x) = 12(x - 2)(x - 6)'
    op: 'Przyrównujemy do zera i badamy znak w dziedzinie'
    why: 'Pochodna zeruje się dla $x = 2$ i $x = 6$, ale $6$ nie należy do dziedziny $(0,\; 6)$. Na $(0,\; 2)$ oba nawiasy są ujemne, więc iloczyn jest dodatni; na $(2,\; 6)$ mają różne znaki, więc iloczyn jest ujemny.'
  - label: 'Znak pochodnej'
    eq: '\begin{aligned} V''(x) > 0 &\iff x \in (0,\; 2) \\ V''(x) = 0 &\iff x = 2 \\ V''(x) < 0 &\iff x \in (2,\; 6) \end{aligned}'
    op: 'Liczymy $V(2)$'
    why: 'Objętość rośnie na $(0,\; 2]$ i maleje na $[2,\; 6)$, więc dla $x = 2\ \text{dm}$ jest największa w całej dziedzinie.'
  - eq: 'V(2) = 2 \cdot (12 - 2 \cdot 2)^2 = 2 \cdot 8^2'
final: 'V_{\max} = V(2) = 128\ \text{dm}^3'
result: 'Objętość pudełka jest największa dla wyciętych kwadratów o boku $x = 2\ \text{dm}$ i wynosi wówczas $128\ \text{dm}^3$.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – zapisanie wzoru funkcji objętości $V(x) = x(12 - 2x)^2$ oraz wyznaczenie dziedziny $x \in (0,\; 6)$,
  - **1 pkt** – poprawne obliczenie pochodnej $V'(x) = 12x^2 - 96x + 144$ (lub w postaci iloczynowej $12(x - 2)(x - 6)$),
  - **1 pkt** – wyznaczenie punktu stacjonarnego $x = 2 \in (0,\; 6)$ oraz pełne uzasadnienie maksimum globalnego przez znak pochodnej $V'(x)$,
  - **1 pkt** – obliczenie maksymalnej objętości $V_{\max} = 128\ \text{dm}^3$.
```

## Sprawdź się

```quiz
title: 'Test diagnostyczny: algebra, parametr, granice, szeregi i pochodne'
questions:
  - question: 'Liczba całkowita $n$ przy dzieleniu przez $4$ daje resztę $3$. Jaką resztę przy dzieleniu przez $4$ daje liczba $n^3 + 1$?'
    options:
      - text: '$1$'
        feedback: 'Sprawdź wynik na konkretnej liczbie o reszcie $3$ z dzielenia przez $4$, na przykład dla $n = 3$: $3^3 + 1 = 28 = 4 \cdot 7 + 0$.'
      - text: '$0$'
        correct: true
      - text: '$2$'
        feedback: 'Rozwiń $(4k + 3)^3 + 1$: wszystkie składniki z $k$ dzielą się przez $4$, a wyrazy wolne dają $3^3 + 1 = 28 = 4 \cdot 7$, więc reszta wynosi $0$.'
      - text: '$3$'
        feedback: 'Sama liczba $3^3 = 27$ daje resztę $3$ z dzielenia przez $4$, ale po dodaniu jedynki otrzymujemy $28$, czyli pełną wielokrotność czwórki.'
    explanation: |
      Zapisujemy dowolną liczbę całkowitą dającą resztę $3$ przy dzieleniu przez $4$ w postaci $n = 4k + 3$ (dla $k \in \mathbb{Z}$) i rozwijamy sześcian sumy:

      $$
      n^3 + 1 = (4k + 3)^3 + 1
      $$

      $$
      n^3 + 1 = 64k^3 + 144k^2 + 108k + 27 + 1
      $$

      $$
      n^3 + 1 = 4(16k^3 + 36k^2 + 27k + 7)
      $$

      Ponieważ czynnik w nawiasie jest liczbą całkowitą, liczba $n^3 + 1$ jest podzielna przez $4$, czyli daje resztę $0$.
  - question: 'Ile wynosi reszta z dzielenia wielomianu $W(x) = 2x^3 - 5x^2 + 3x + 1$ przez dwumian $x + 1$?'
    options:
      - text: '$1$'
        feedback: 'Wartość $W(1) = 1$ to reszta z dzielenia przez $x - 1$, natomiast dwumian $x + 1$ zapisujemy jako $x - (-1)$ i obliczamy $W(-1)$.'
      - text: '$-3$'
        feedback: 'Sprawdź dokładnie znak drugiego składnika: $-5 \cdot (-1)^2 = -5 \cdot 1 = -5$, a nie $+5$.'
      - text: '$9$'
        feedback: 'Zwróć uwagę na znaki przy potęgach liczby $-1$: $2(-1)^3 = -2$, $-5(-1)^2 = -5$ oraz $3(-1) = -3$, więc suma z jedynką jest ujemna.'
      - text: '$-9$'
        correct: true
    explanation: |
      Dwumian $x + 1$ ma postać $x - (-1)$, więc na mocy twierdzenia o reszcie szukana reszta jest równa wartości $W(-1)$:

      $$
      W(-1) = 2 \cdot (-1)^3 - 5 \cdot (-1)^2 + 3 \cdot (-1) + 1
      $$

      $$
      W(-1) = -2 - 5 - 3 + 1
      $$

      $$
      W(-1) = -9
      $$
  - question: 'Ile wynosi granica ciągu $\lim_{n \to \infty} \left(\frac{4n^2 - 3n}{2n^2 + 5} - \sqrt[n]{7}\right)$?'
    options:
      - text: '$1$'
        correct: true
      - text: '$2$'
        feedback: 'Dla każdej stałej dodatniej $a > 0$ granica $\lim_{n \to \infty} \sqrt[n]{a}$ wynosi $1$, a nie $0$. Dlatego od $2$ odejmujemy $1$.'
      - text: '$-5$'
        feedback: 'Wraz ze wzrostem $n$ pierwiastek $\sqrt[n]{7}$ maleje do $1$, a nie pozostaje równy $7$.'
      - text: '$3$'
        feedback: 'Sprawdź znak między składnikami w treści pytania: odejmujemy $\sqrt[n]{7}$ (granica $1$) od granicy ułamka (równej $2$), otrzymując $2 - 1 = 1$.'
    explanation: |
      Obliczamy oddzielnie granice obu zbieżnych ciągów. W pierwszym składniku dzielimy licznik i mianownik przez $n^2$:

      $$
      \lim_{n \to \infty} \frac{4n^2 - 3n}{2n^2 + 5} = \lim_{n \to \infty} \frac{4 - \frac{3}{n}}{2 + \frac{5}{n^2}}
      $$

      $$
      \frac{4 - 0}{2 + 0} = 2
      $$

      Drugi składnik ma znaną granicę:

      $$
      \lim_{n \to \infty} \sqrt[n]{7} = 1
      $$

      Z twierdzenia o granicy różnicy ciągów zbieżnych dostajemy:

      $$
      2 - 1 = 1
      $$
  - question: 'Pochodna funkcji $f(x) = \sqrt{3x + 1}$ dla $x > -\frac{1}{3}$ wyraża się wzorem:'
    options:
      - text: '$f''(x) = \frac{1}{2\sqrt{3x + 1}}$'
        feedback: 'Zabrakło czynnika z pochodnej funkcji wewnętrznej! Zgodnie z regułą funkcji złożonej należy pomnożyć wynik przez $(3x + 1)'' = 3$.'
      - text: '$f''(x) = \frac{3}{\sqrt{3x + 1}}$'
        feedback: 'Pochodna zewnętrznej funkcji potęgowej $u^{\frac{1}{2}}$ zawiera współczynnik $\frac{1}{2}$, stąd w mianowniku musi stać $2\sqrt{3x + 1}$.'
      - text: '$f''(x) = \frac{3}{2\sqrt{3x + 1}}$'
        correct: true
      - text: '$f''(x) = \frac{3}{2}\sqrt{3x + 1}$'
        feedback: 'Podczas różniczkowania wykładnik maleje o $1$: $\frac{1}{2} - 1 = -\frac{1}{2}$, więc pierwiastek trafia do mianownika.'
    explanation: |
      Zapisujemy funkcję $f$ jako złożenie funkcji potęgowej o wykładniku $\frac{1}{2}$ z funkcją liniową $g(x) = 3x + 1$:

      $$
      f(x) = (3x + 1)^{\frac{1}{2}}
      $$

      Stosujemy regułę różniczkowania funkcji złożonej $(u^{\frac{1}{2}})' = \frac{1}{2} u^{-\frac{1}{2}} \cdot u'$ dla funkcji wewnętrznej $u = g(x) = 3x + 1$:

      $$
      f'(x) = \frac{1}{2}(3x + 1)^{-\frac{1}{2}} \cdot (3x + 1)'
      $$

      $$
      f'(x) = \frac{1}{2\sqrt{3x + 1}} \cdot 3
      $$

      $$
      f'(x) = \frac{3}{2\sqrt{3x + 1}}
      $$
```

## Podsumowanie

- **Założenia i dziedzina zawsze wyprzedzają rachunek:** w zadaniach z parametrem najpierw sprawdzaj współczynnik przy $x^2$ i znak wyróżnika $\Delta$, w nierównościach wymiernych wykluczaj zera mianownika, a w szeregu geometrycznym zawsze zapisuj warunek $\lvert q \rvert < 1$.
- **Struktura wyrażeń oszczędza czas i błędy:** wzór na zamianę podstawy logarytmu, rozkład sześcianów $a^3 \pm b^3$, wzory Viète'a oraz twierdzenie Bézouta pozwalają uprościć zadanie, zanim pojawią się uciążliwe rachunki.
- **Granice funkcji dzielą się na dwa czytelne scenariusze:** symbol $\left[\frac{0}{0}\right]$ rozkładamy i skracamy, natomiast przy symbolu $\left[\frac{c}{0}\right]$ ($c \neq 0$) zawsze wyznaczamy obie granice jednostronne.
- **Pochodna zamyka zadania o stycznej, monotoniczności i optymalizacji:** równanie $f'(x) = 0$ wskazuje dopiero kandydata na ekstremum – pełny dowód maksimum lub minimum wymaga zbadania zmiany znaku pochodnej $f'(x)$ w dziedzinie modelu.
- **Dzielenie z resztą porządkuje nieskończone zbiory liczb całkowitych:** zapis $n = dk + r$ w połączeniu ze wzorami na sześciany przekształca dowody podzielności w krótkie, przejrzyste rachunki algebraiczne.
