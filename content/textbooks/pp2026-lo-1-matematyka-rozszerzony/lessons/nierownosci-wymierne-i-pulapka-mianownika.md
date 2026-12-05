---
title: 'Nierówności wymierne i pułapka mianownika: dziedzina, sprowadzanie do zera i zamiana ilorazu na iloczyn'
requirements: ["II.6", "III.2", "III.7"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz na konkretnym kontrprzykładzie, dlaczego w nierówności wymiernej nie wolno mnożyć obu stron przez mianownik o nieznanym znaku,
  - rozwiążesz równanie wymierne w postaci ilorazu wielomianów równego zeru, wyznaczając dziedzinę przed jakimkolwiek skracaniem ułamka,
  - dodasz i odejmiesz wyrażenia wymierne o różnych mianownikach, budując wspólny mianownik i pilnując ukrytego nawiasu nad kreską ułamkową,
  - rozwiążesz nierówność wymierną niezawodną metodą pięciu kroków z zamianą znaku ilorazu na znak iloczynu oraz dokładną kontrolą dziurek w dziedzinie.
keywords: [nierówność wymierna, wyrażenie wymierne, dziedzina, pułapka mianownika, wspólny mianownik, zamiana ilorazu na iloczyn, równanie wymierne, pierwiastek obcy]
---

## Dlaczego mnożenie nierówności przez mianownik niszczy rozwiązanie?

Rozwiązywanie równań wymiernych wyrabia w nas mocny odruch: „widzisz ułamek, więc pomnóż obie strony przez mianownik, żeby pozbyć się kreski ułamkowej”. Przy równaniach ten ruch jest bezpieczny, o ile wcześniej wykluczysz z dziedziny zera mianownika. W **nierównościach wymiernych** ten sam odruch prowadzi jednak do jednego z najczęstszych błędów w całym liceum.

Sprawdźmy to natychmiast na konkretnej nierówności:

$$
\frac{x + 2}{x - 3} \ge 2
$$

Zanim wykonasz jakiekolwiek przekształcenie, podstaw do tej nierówności liczbę $x = 0$. Lewa strona wynosi wtedy:

$$
\frac{0 + 2}{0 - 3} = -\frac{2}{3}
$$

Czy $-\frac{2}{3} \ge 2$? **Nie** – żadna liczba ujemna nie jest większa ani równa dodatniej liczbie $2$. Zatem liczba $x = 0$ na pewno **nie należy** do zbioru rozwiązań nierówności $\frac{x + 2}{x - 3} \ge 2$.

Zobacz teraz, jaka katastrofa wydarzy się, jeśli ktoś bez namysłu pomnoży obie strony nierówności $\frac{x + 2}{x - 3} \ge 2$ przez mianownik $(x - 3)$, zostawiając znak $\ge$ bez zmian:

$$
\begin{aligned}
x + 2 &\ge 2(x - 3) \\
x + 2 &\ge 2x - 6 \\
8 &\ge x
\end{aligned}
$$

Otrzymany w ten sposób błędny zbiór $x \in (-\infty;\; 8]$ zawiera liczbę $x = 0$, która przed chwilą dała oczywisty fałsz! Co gorsza, ten błędny przedział zawiera nawet liczbę $x = 3$, dla której w wyjściowej nierówności powstaje niedozwolone dzielenie przez zero $\frac{5}{0}$.

Dlaczego ten rachunek całkowicie się rozsypał? Przyjrzyj się mianownikowi $x - 3$:
- dla $x > 3$ wyrażenie $x - 3$ jest **dodatnie**, więc mnożenie obu stron przez $(x - 3)$ zachowuje znak $\ge$,
- dla $x < 3$ wyrażenie $x - 3$ jest **ujemne** (na przykład dla $x = 0$ wynosi $-3$), więc mnożenie obu stron przez $(x - 3)$ **musi odwrócić** znak $\ge$ na $\le$,
- dla $x = 3$ wyrażenie $x - 3$ wynosi $0$, więc ułamek $\frac{x + 2}{x - 3}$ w ogóle nie istnieje.

Ponieważ znak mianownika $x - 3$ zależy od niewiadomej $x$, w chwili mnożenia nie wiesz, czy znak nierówności ma pozostać bez zmian, czy się odwrócić. W tej lekcji poznasz niezawodny, pięciokrokowy sposób rozwiązywania nierówności wymiernych, który całkowicie omija tę pułapkę.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty z zakresu podstawowego i poprzedniej lekcji
prompt: Rozwiń wybraną kartę, jeśli chcesz szybko odświeżyć dziedzinę ułamków, kolejność działań albo wykres znaków wielomianu.
tabs:
  - label: Dziedzina i pierwiastek obcy
    text: 'Dzielenie przez zero jest niewykonalne, dlatego w każdym wyrażeniu z niewiadomą w mianowniku najpierw wyznaczamy dziedzinę $D$ – wyrzucamy ze zbioru $\mathbb{R}$ wszystkie liczby zerujące którykolwiek mianownik. Kandydat spoza dziedziny to pierwiastek obcy i musi zostać odrzucony.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych i dziedzinie
  - label: Skracanie i mnożenie ułamków
    text: 'Skracać wolno wyłącznie wspólne czynniki mnożące cały licznik i cały mianownik (nigdy składniki sumy lub różnicy), i dopiero po wcześniejszym zapisaniu dziedziny z postaci wyjściowej.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/mnozenie-i-dzielenie-wyrazen-wymiernych
    linkLabel: Otwórz lekcję o mnożeniu i dzieleniu wyrażeń wymiernych
  - label: Nawiasy i minus przed ułamkiem
    text: 'Kreska ułamkowa działa jak ukryty nawias obejmujący cały licznik. Znak minus przed ułamkiem zmienia znak każdego wyrazu w liczniku tego ułamka: $-\frac{a - b}{c} = \frac{-(a - b)}{c} = \frac{-a + b}{c}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i kolejności działań
  - label: Wykres znaków i zapis przedziałów
    text: 'Znak wielomianu w postaci iloczynowej odczytujemy z wykresu fali (start od prawej strony zgodnie ze znakiem współczynnika wiodącego; krotność nieparzysta przebija oś, parzysta odbija się od osi). W całej lekcji używamy nawiasów kwadratowych $[a;\; b]$ jako równoważnego zapisu nawiasów ostrych $\langle a;\; b \rangle$ (kraniec należy do zbioru) oraz okrągłych $(a;\; b)$ (kraniec nie należy).'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wielomianowe-krok-po-kroku
    linkLabel: Otwórz lekcję o nierównościach wielomianowych
```

## Dziedzina i równanie wymierne w postaci ilorazu równego zeru

Zanim przejdziemy do nierówności, uporządkujmy sytuację, w której iloraz dwóch wielomianów przyrównujemy do zera:

$$
\frac{V(x)}{W(x)} = 0
$$

Zacznij od obejrzenia w scenie interaktywnej, w jaki sposób liczby zerujące mianownik wybijają w osi liczbowej **dziurki**, w które potrafią wpaść kandydaci na rozwiązania. Zwróć szczególną uwagę na ostatnie kroki przewodnika, dotyczące równania typu $\frac{x - 3}{2x - 6} = 0$.

```scene
model: matematyka/iloczyn-rowny-zero-i-dziedzina
title: Dziedzina to dziurki w osi
caption: 'Liczby, które zerują mianownik, wypadają z osi. Kandydaci z przyrównania licznika do zera spadają na oś – jeśli trafią w dziurkę, to pierwiastek obcy. Etapy zmieniasz przyciskami w scenie albo pod nią.'
height: 440
params: { tryb: dziedzina, rownanie: wspolny-czynnik, etap: 0 }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    value: wspolny-czynnik
    options: [{ value: wspolny-czynnik, label: "(x − 3)(x + 2)/((x − 3)(x − 1)) = 0" }, { value: zero-obcy, label: "(x − 3)/(2x − 6) = 0" }, { value: zero-ok, label: "(2x − 6)/(x + 1) = 0" }]
  - id: etap
    label: Krok
    type: choice
    value: 0
    options: [{ value: 0, label: równanie }, { value: 1, label: dziedzina }, { value: 2, label: licznik = 0 }, { value: 3, label: kandydaci }, { value: 4, label: konfrontacja }]
steps:
  - title: 'Najpierw dziedzina'
    text: 'Mianownik $(x - 3)(x - 1)$ zeruje się dla $3$ i dla $1$. Te dwie liczby wypadają z osi, zanim cokolwiek skrócimy: $D = \mathbb{R} \setminus \{1, 3\}$.'
    focus: dziurki
    state: { rownanie: wspolny-czynnik, etap: 1 }
  - title: Licznik równy zero
    text: 'W dziedzinie ułamek jest zerem tylko wtedy, gdy zeruje się licznik: $(x - 3)(x + 2) = 0$. Kandydaci to $-2$ i $3$.'
    focus: kandydaci
    state: { rownanie: wspolny-czynnik, etap: 3 }
  - title: Konfrontacja z dziedziną
    text: 'Kandydat $3$ wpada w dziurkę – zeruje też mianownik, więc to pierwiastek obcy. Zostaje $x = -2$. Gdyby ktoś najpierw skrócił $(x - 3)$, nie zobaczyłby tej dziurki.'
    state: { rownanie: wspolny-czynnik, etap: 4 }
  - title: Ułamek równy zero
    text: 'W $\frac{x - 3}{2x - 6} = 0$ licznik zeruje się tylko dla $3$, a właśnie $3$ wypada z dziedziny. Zbiór rozwiązań jest pusty.'
    focus: rozwiazanie
    state: { rownanie: zero-obcy, etap: 4 }
  - title: Twoja kolej
    text: 'Wybierz równanie $\frac{2x - 6}{x + 1} = 0$ i przejdź przyciskami przez wszystkie kroki. Przed konfrontacją przewidź, czy kandydat trafi w dziurkę.'
    state: { rownanie: zero-ok, etap: 0 }
parts:
  - id: rownanie
    name: Równanie
    text: 'Równanie wymierne – niewiadoma stoi w mianowniku.'
  - id: dziurki
    name: Dziedzina
    text: 'Miejsca zerowe mianowników to dziurki w osi – tych liczb nie wolno podstawić.'
  - id: na-krzyz
    name: Licznik równy zero
    text: 'Ułamek jest zerem wtedy i tylko wtedy, gdy licznik jest zerem – i to tylko w dziedzinie.'
  - id: kandydaci
    name: Kandydaci
    text: 'Rozwiązania równania bez ułamków – jeszcze trzeba je sprawdzić.'
  - id: obcy
    name: Pierwiastek obcy
    text: 'Kandydat spoza dziedziny – odrzucamy go.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Tylko kandydaci z dziedziny.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” i „Wstecz” prowadzą przez cztery kroki rytuału.'
```

```callout
kind: definicja
title: Kiedy ułamek algebraiczny jest równy zero?
text: |
  Dla dowolnych wielomianów $V(x)$ oraz $W(x)$ (gdzie $W(x)$ nie jest wielomianem zerowym) zachodzi równoważność:

  $$
  \frac{V(x)}{W(x)} = 0 \iff V(x) = 0 \quad \text{oraz} \quad W(x) \neq 0
  $$

  Ułamek jest równy zero **wtedy i tylko wtedy**, gdy jego **licznik wynosi zero**, a jednocześnie jego **mianownik jest różny od zera**.
```

Zobacz, dlaczego w równaniu ze wspólnym czynnikiem w liczniku i mianowniku **nie wolno skracać ułamka przed wyznaczeniem dziedziny**. Gdyby w równaniu $\frac{(x - 3)(x + 2)}{(x - 3)(x - 1)} = 0$ ktoś od razu skreślił czynnik $(x - 3)$, straciłby z oczu informację, że $x = 3$ zeruje wyjściowy mianownik. W jeszcze groźniejszym przykładzie $\frac{(x - 3)^2}{(x - 3)(x - 1)} = 0$ przedwczesne skrócenie jednego czynnika $(x - 3)$ zostawiłoby ułamek $\frac{x - 3}{x - 1} = 0$ i podsunęło fałszywy pierwiastek $x = 3$, który po podstawieniu do oryginału daje niedozwolone $\frac{0}{0}$!

```derivation
title: 'Przykład wprowadzający – równanie wymierne ze wspólnym czynnikiem'
intro: 'Rozwiąż równanie $\frac{(x - 3)(x + 2)}{(x - 3)(x - 1)} = 0$, pilnując kolejności: najpierw dziedzina, dopiero potem zerowanie licznika.'
task: '\frac{(x - 3)(x + 2)}{(x - 3)(x - 1)} = 0'
idea: 'Nie skracamy czynnika $(x - 3)$ przed ustaleniem dziedziny. Najpierw wykluczamy z $\mathbb{R}$ wszystkie liczby zerujące mianownik $(x - 3)(x - 1)$, następnie szukamy zer licznika $(x - 3)(x + 2)$ i sprawdzamy, którzy kandydaci należą do dziedziny.'
steps:
  - eq: '(x - 3)(x - 1) \neq 0'
    op: 'Wyznaczamy dziedzinę równania z postaci wyjściowej'
    why: 'Iloczyn dwóch wyrażeń jest różny od zera wtedy i tylko wtedy, gdy żaden z czynników nie jest zerem. Muszą więc zachodzić jednocześnie $x - 3 \neq 0$ oraz $x - 1 \neq 0$.'
  - eq: '\begin{gathered} x \neq 3 \quad \text{oraz} \quad x \neq 1 \\ D = \mathbb{R} \setminus \{1,\; 3\} \end{gathered}'
    op: 'Przyrównujemy licznik ułamka do zera'
    why: 'Dla każdej liczby $x \in D$ mianownik jest niezerowy, więc ułamek wynosi zero wtedy i tylko wtedy, gdy jego licznik jest równy zero.'
  - eq: '(x - 3)(x + 2) = 0'
    op: 'Wyznaczamy kandydatów z zerowania czynników licznika'
    why: 'Iloczyn wynosi zero wtedy i tylko wtedy, gdy $x - 3 = 0$ lub $x + 2 = 0$.'
  - eq: 'x = 3 \quad \text{lub} \quad x = -2'
    op: 'Konfrontujemy obu kandydatów z dziedziną $D = \mathbb{R} \setminus \{1,\; 3\}$'
    why: 'Kandydat $x = 3$ nie należy do dziedziny $D$ (zeruje wyjściowy mianownik), więc jest pierwiastkiem obcym i odrzucamy go. Kandydat $x = -2$ należy do dziedziny $D$, bo $(-2 - 3)(-2 - 1) = (-5)(-3) = 15 \neq 0$.'
final: 'x = -2'
result: 'Sprawdzenie w równaniu wyjściowym dla $x = -2$: $\frac{(-2 - 3)(-2 + 2)}{(-2 - 3)(-2 - 1)} = \frac{(-5) \cdot 0}{(-5) \cdot (-3)} = \frac{0}{15} = 0$. Równanie ma dokładnie jedno rozwiązanie $x = -2$.'
```

## Dodawanie i odejmowanie wyrażeń wymiernych: wspólny mianownik i ukryty nawias

Aby rozwiązać nierówność wymierną z kilkoma ułamkami, musimy umieć sprowadzać sumę i różnicę wyrażeń wymiernych do **jednego ułamka** $\frac{L(x)}{M(x)}$. Działa tu ta sama zasada co przy ułamkach zwykłych typu $\frac{1}{3} - \frac{1}{4}$, tylko zamiast liczb całkowitych mamy wielomiany w mianownikach.

Oto bezpieczna kolejność czterech czynności przy dodawaniu lub odejmowaniu wyrażeń wymiernych:
1. **Rozłóż mianowniki na czynniki i wyznacz dziedzinę $D$** (wyrzuć wszystkie zera wszystkich mianowników).
2. **Zbuduj wspólny mianownik** – iloczyn wszystkich różnych czynników występujących w mianownikach (każdy czynnik bierzemy w najwyższej potędze, w jakiej pojawia się w którymś mianowniku).
3. **Rozszerz każdy ułamek** przez brakujący czynnik jego mianownika (mnożysz licznik i mianownik tego samego ułamka przez to samo wyrażenie różne od zera w $D$).
4. **Zapisz wszystko nad jedną kreską ułamkową** – przed odjęciem całego licznika drugiego ułamka **zawsze postaw nawias**, a dopiero w kolejnym kroku opuść nawias ze zmianą wszystkich znaków w jego wnętrzu.

```recap
title: Potrzebujesz odświeżyć wspólny mianownik i minus przed kreską ułamkową?
prompt: Zanim przejdziesz do dodawania i odejmowania wyrażeń wymiernych, upewnij się, że znak minus przed nawiasem oraz wyłączanie przed nawias nie sprawiają już kłopotu.
tabs:
  - label: Minus przed kreską ułamkową
    text: 'Gdy odejmujesz ułamek $\frac{B}{M}$ od ułamka $\frac{A}{M}$, zawsze zapisuj licznik drugiego ułamka w nawiasie: $\frac{A}{M} - \frac{B}{M} = \frac{A - (B)}{M}$. Na przykład $\frac{x + 2}{x} - \frac{x - 5}{x} = \frac{(x + 2) - (x - 5)}{x} = \frac{x + 2 - x + 5}{x} = \frac{7}{x}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do lekcji o nawiasach i znakach
  - label: Rozkładanie mianowników
    text: 'Zanim pomnożysz dwa mianowniki przez siebie, sprawdź, czy nie mają wspólnego czynnika – na przykład mianowniki $x^2 - x = x(x - 1)$ oraz $x - 1$ mają najmniejszy wspólny mianownik $x(x - 1)$, a nie $x(x - 1)^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania czynnika przed nawias
```

Przećwicz oba kluczowe schematy sprowadzania do wspólnego mianownika krok po kroku – szczególnie zwróć uwagę na drugi podpunkt, ponieważ pojawi się on za chwilę jako lewa strona naszej nierówności wymiernej.

```derivation
title: 'Sprowadzanie różnicy wyrażeń wymiernych do jednego ułamka'
intro: 'Wyznacz dziedzinę i zapisz w postaci jednego ułamka wyrażenia: a) $\frac{1}{x + 1} - \frac{1}{x}$, b) $\frac{x + 1}{x + 2} - \frac{x - 1}{x + 1}$.'
idea: 'Dla każdego wyrażenia najpierw wykluczamy zera obu mianowników, potem rozszerzamy ułamki do wspólnego mianownika, łączymy liczniki w nawiasach nad jedną kreską ułamkową i dopiero na końcu opuszczamy nawias po znaku minus.'
parts:
  - label: 'a)'
    task: '\frac{1}{x + 1} - \frac{1}{x}'
    steps:
      - text: 'Wykluczamy zera obu mianowników:'
        eq: '\begin{gathered} x + 1 \neq 0 \;\text{ oraz }\; x \neq 0 \\ D = \mathbb{R} \setminus \{-1,\; 0\} \end{gathered}'
        op: 'Rozszerzamy oba ułamki do wspólnego mianownika $x(x + 1)$'
        why: 'Mianowniki $(x + 1)$ oraz $x$ nie mają wspólnego czynnika (poza liczbą $1$), więc najmniejszym wspólnym mianownikiem jest ich iloczyn $x(x + 1)$. Pierwszy ułamek rozszerzamy przez $x$, a drugi przez $(x + 1)$ – oba te wyrażenia są różne od zera w dziedzinie $D$.'
      - eq: '\frac{1 \cdot x}{x(x + 1)} - \frac{1 \cdot (x + 1)}{x(x + 1)}'
        op: 'Zapisujemy różnicę nad jedną kreską ułamkową z nawiasem po minusie'
        why: 'Kreska ułamkowa obejmuje cały licznik drugiego ułamka, dlatego po znaku minus zapisujemy wyrażenie $(x + 1)$ w nawiasie.'
      - eq: '\frac{x - (x + 1)}{x(x + 1)}'
        op: 'Opuszczamy nawias, zmieniając znak każdego wyrazu wewnątrz'
        why: 'Minus przed nawiasem $(x + 1)$ zamienia $+x$ na $-x$ oraz $+1$ na $-1$. Bez nawiasu łatwo błędnie zapisać $x - x + 1$.'
      - eq: '\frac{x - x - 1}{x(x + 1)}'
        op: 'Redukujemy wyrazy podobne $x - x = 0$'
    final: '\begin{gathered} \frac{1}{x + 1} - \frac{1}{x} = -\frac{1}{x(x + 1)} \\ D = \mathbb{R} \setminus \{-1,\; 0\} \end{gathered}'
  - label: 'b)'
    task: '\frac{x + 1}{x + 2} - \frac{x - 1}{x + 1}'
    steps:
      - text: 'Wykluczamy zera obu mianowników:'
        eq: '\begin{gathered} x + 2 \neq 0 \;\text{ oraz }\; x + 1 \neq 0 \\ D = \mathbb{R} \setminus \{-2,\; -1\} \end{gathered}'
        op: 'Rozszerzamy ułamki do wspólnego mianownika $(x + 2)(x + 1)$'
        why: 'Pierwszemu mianownikowi brakuje czynnika $(x + 1)$, a drugiemu czynnika $(x + 2)$. Oba są niezerowe w dziedzinie $D$.'
      - eq: '\frac{(x + 1)(x + 1)}{(x + 2)(x + 1)} - \frac{(x - 1)(x + 2)}{(x + 2)(x + 1)}'
        op: 'Łączymy ułamki nad jedną kreską, chroniąc drugi iloczyn nawiasem'
        why: 'Cały iloczyn $(x - 1)(x + 2)$ jest odejmowany, więc nawias chroni znaki wszystkich wyrazów powstałych po jego wymnożeniu.'
      - eq: '\frac{(x + 1)^2 - (x - 1)(x + 2)}{(x + 2)(x + 1)}'
        op: 'Wymnażamy oba wyrażenia w liczniku, nie opuszczając jeszcze drugiego nawiasu'
        why: 'Ze wzoru skróconego mnożenia $(x + 1)^2 = x^2 + 2x + 1$, a mnożąc każdy wyraz przez każdy dostajemy $(x - 1)(x + 2) = x^2 + 2x - x - 2 = x^2 + x - 2$.'
      - eq: '\frac{(x^2 + 2x + 1) - (x^2 + x - 2)}{(x + 2)(x + 1)}'
        op: 'Opuszczamy nawias ze zmianą wszystkich znaków w drugim trójmianie'
        why: 'Minus przed nawiasem zmienia $+x^2$ na $-x^2$, $+x$ na $-x$ oraz $-2$ na $+2$.'
      - eq: '\frac{x^2 + 2x + 1 - x^2 - x + 2}{(x + 2)(x + 1)}'
        op: 'Redukujemy wyrazy podobne w liczniku: $x^2 - x^2 = 0$, $2x - x = x$, $1 + 2 = 3$'
    final: '\begin{gathered} \frac{x + 1}{x + 2} - \frac{x - 1}{x + 1} = \frac{x + 3}{(x + 2)(x + 1)} \\ D = \mathbb{R} \setminus \{-2,\; -1\} \end{gathered}'
```

## Niezawodny algorytm pięciu kroków dla nierówności wymiernej

Wiemy już, dlaczego **nie wolno** mnożyć nierówności wymiernej przez mianownik $M(x)$ (bo nie znamy jego znaku). W takim razie co wolno zrobić, żeby bezpiecznie pozbyć się ułamka? Odpowiedź kryje się w jednym prostym spostrzeżeniu: **znak ilorazu dwóch niezerowych liczb jest zawsze taki sam jak znak ich iloczynu**.

Zobacz to najpierw na wykresach – na nierówności ze wstępu lekcji.

```scene
model: matematyka/nierownosc-iloraz-iloczyn
title: Iloraz i iloczyn mają ten sam znak
caption: 'Górny pas to prawdziwy wykres ułamka, dolny – wykres iloczynu licznika i mianownika. Różowa przerywana linia to miejsce zerowe mianownika (asymptota). Punkt $x$ przeciągasz za trójkąt na osi albo suwakiem; etapy, przykład i znak zmieniasz przyciskami pod rysunkiem.'
height: 500
params: { przyklad: wstep, etap: 0, x: 0 }
controls:
  - id: przyklad
    label: Nierówność
    type: choice
    value: wstep
    options: [{ value: wstep, label: '(x + 2)/(x − 3) ≥ 2' }, { value: dwa-ulamki, label: 'przykład 2' }, { value: wspolny-czynnik, label: 'przykład 3' }]
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: 'wyjściowa' }, { value: 1, label: 'zero po prawej' }, { value: 2, label: 'iloczyn' }, { value: 3, label: 'część wspólna z D' }]
  - id: rel
    label: Znak
    type: choice
    value: '>='
    options: [{ value: '>=', label: '≥' }, { value: '>', label: '>' }, { value: '<=', label: '≤' }, { value: '<', label: '<' }]
  - { id: x, label: 'Punkt x', type: slider, min: -4.5, max: 11, step: 0.5, value: 0 }
steps:
  - title: Wykres zamiast mnożenia
    text: 'Biała krzywa to lewa strona $\frac{x + 2}{x - 3}$, zielona prosta to $y = 2$. Nierówność zachodzi tam, gdzie krzywa leży na prostej albo nad nią – tylko na $(3; 8]$. Dla $x = 0$ krzywa jest nisko pod prostą.'
    state: { przyklad: wstep, etap: 0, rel: '>=', x: 0, mnozenie: false }
  - title: Co zrobiło mnożenie
    text: 'Pomnożenie przez $x - 3$ dało $x \le 8$ – różowa półprosta pod osią. Zabiera całą lewą gałąź, a ta leży pod prostą. Na lewo od $3$ mianownik jest ujemny, więc tam znak nierówności musiał się odwrócić.'
    state: { przyklad: wstep, etap: 0, rel: '>=', x: 0, mnozenie: true }
  - title: Zero po prawej stronie
    text: 'Odejmujemy $2$ od obu stron: krzywa i prosta zjeżdżają o $2$ w dół, prosta staje się osią $x$. Pytamy już tylko o znak ułamka $\frac{-x + 8}{x - 3}$ – zbiór się nie zmienił.'
    state: { przyklad: wstep, etap: 1, rel: '>=', x: 0, mnozenie: false }
  - title: Pod spodem iloczyn
    text: 'Dolny pas to $(-x + 8)(x - 3)$. Licznik i mianownik mają te same wartości, więc iloraz i iloczyn są dodatnie albo ujemne razem – znaki w obu pasach się zgadzają. Przesuń punkt $x$ i porównaj liczby.'
    state: { przyklad: wstep, etap: 2, rel: '>=', x: 5, mnozenie: false }
  - title: 'Punkt x = 3'
    text: 'W $x = 3$ iloczyn jest równy $0$, więc nierówność $\ge 0$ by go przyjęła. Ułamek w $x = 3$ w ogóle nie istnieje – tam stoi asymptota.'
    state: { przyklad: wstep, etap: 2, rel: '>=', x: 3, mnozenie: false }
  - title: Część wspólna z dziedziną
    text: 'Dlatego na końcu bierzemy część wspólną z dziedziną: $[3; 8] \cap (\mathbb{R} \setminus \{3\}) = (3; 8]$. Liczba $8$ zostaje – zeruje tylko licznik.'
    state: { przyklad: wstep, etap: 3, rel: '>=', x: 3, mnozenie: false }
  - title: 'Dziurka i punkt izolowany'
    text: 'W przykładzie 3 czynnik $(x - 2)$ stoi w liczniku i w mianowniku. Wykres ułamka ma w $x = 2$ dziurkę, a iloczyn – podwójne miejsce zerowe, czyli punkt izolowany. Po części wspólnej z dziedziną zostaje $[-2; 1)$.'
    state: { przyklad: wspolny-czynnik, etap: 3, rel: '<=', x: -1, mnozenie: false }
  - title: Twoja kolej
    text: 'Zostań przy przykładzie 3 i wybierz znak $\ge$. Przewidź zbiór, przejdź przez etapy i porównaj wynik z ramką pod przykładem 3.'
    state: { przyklad: wspolny-czynnik, etap: 1, rel: '<=', x: 0, mnozenie: false }
parts:
  - id: iloraz
    name: Wykres ułamka
    text: 'Prawdziwy wykres lewej strony. Kawałki, na których nierówność zachodzi, są podświetlone.'
  - id: iloczyn
    name: Wykres iloczynu
    text: 'Wykres $L(x) \cdot M(x)$ – wielomian, którego znak odczytujemy jak zwykle.'
  - id: znaki
    name: Znaki w przedziałach
    text: 'Znak ułamka i znak iloczynu w każdym przedziale – zawsze te same.'
  - id: asymptoty
    name: Miejsca zerowe
    text: 'Różowa przerywana linia – miejsce zerowe mianownika (asymptota albo dziurka). Szara – miejsce zerowe licznika.'
  - id: punkt
    name: Punkt x
    text: 'Pionowa kreska przez oba wykresy. Pod rysunkiem wartości licznika, mianownika, ilorazu i iloczynu.'
  - id: os
    name: Zbiór rozwiązań
    text: 'Na osi zbiór odczytany z wykresu ułamka, a w etapie „iloczyn” – zbiór dla iloczynu.'
  - id: bledne
    name: Wynik mnożenia przez mianownik
    text: 'Półprosta $x \le 8$ z błędnego mnożenia – zawiera liczby, które nierówności nie spełniają.'
  - id: dziedzina
    name: Dziedzina
    text: 'Zera mianownika wypadają ze zbioru, nawet gdy iloczyn jest w nich równy zero.'
```

```callout
kind: zapamietaj
title: Zamiana znaku ilorazu na znak iloczynu – dwa niezależne dowody
text: |
  Dla każdej liczby $x$ z dziedziny (czyli przy założeniu **$M(x) \neq 0$**) zachodzą równoważności:

  $$
  \begin{aligned}
  \frac{L(x)}{M(x)} > 0 &\iff L(x) \cdot M(x) > 0 \\
  \frac{L(x)}{M(x)} \ge 0 &\iff L(x) \cdot M(x) \ge 0 \quad (\text{przy zachowaniu warunku } M(x) \neq 0)
  \end{aligned}
  $$

  Analogiczne równoważności zachodzą dla znaków $<$ oraz $\le$. **Dlaczego wolno wykonać tę zamianę? Oto dwa dowody:**

  1. **Dowód z reguły znaków:** Iloraz $\frac{a}{b}$ (dla $b \neq 0$) jest dodatni wtedy i tylko wtedy, gdy liczby $a$ i $b$ mają ten sam znak (obie dodatnie albo obie ujemne) – dokładnie w tych samych sytuacjach dodatni jest iloczyn $a \cdot b$. Iloraz $\frac{a}{b}$ jest ujemny wtedy i tylko wtedy, gdy $a$ i $b$ mają przeciwne znaki – dokładnie wtedy ujemny jest iloczyn $a \cdot b$. Jeśli $a = 0$ (przy $b \neq 0$), to zarówno iloraz $\frac{0}{b}$, jak i iloczyn $0 \cdot b$ wynoszą $0$.
  2. **Dowód przez mnożenie przez kwadrat mianownika $[M(x)]^2$:** W dziedzinie $D$ zachodzi $M(x) \neq 0$. Kwadrat każdej niezerowej liczby rzeczywistej jest **zawsze ściśle dodatni**: $[M(x)]^2 > 0$. Ponieważ znamy znak wyrażenia $[M(x)]^2$ (jest dodatni dla każdego $x \in D$), wolno pomnożyć obie strony nierówności przez $[M(x)]^2$ bez odwracania jej znaku:

  $$
  \frac{L(x)}{M(x)} \cdot [M(x)]^2 \ge 0 \cdot [M(x)]^2 \iff L(x) \cdot M(x) \ge 0
  $$

  Zapis iloczynowy $L(x) \cdot M(x) \ge 0$ sam z siebie dopuszczałby liczby zerujące $M(x)$, dlatego **warunek z dziedziny $M(x) \neq 0$ obowiązuje aż do ostatecznej odpowiedzi**!
```

Możemy teraz zebrać cały proces rozwiązywania dowolnej nierówności wymiernej w jeden żelazny schemat pięciu kroków:

1. **Krok 1 – Dziedzina $D$:** Wyklucz z $\mathbb{R}$ wszystkie miejsca zerowe wszystkich mianowników występujących w nierówności. Na osi liczbowej te punkty będą **zawsze pustymi kółkami**, nawet jeśli nierówność ma znak $\le$ lub $\ge$.
2. **Krok 2 – Zero po prawej stronie:** Przenieś wszystkie wyrażenia na jedną (najwygodniej lewą) stronę, aby po prawej stronie stało dokładnie $0$. (Dopóki po prawej stronie stoi liczba różna od zera, np. $2$, nie możesz zamienić ilorazu na iloczyn – reguła znaków działa wyłącznie względem zera!)
3. **Krok 3 – Jeden ułamek $\frac{L(x)}{M(x)}$:** Sprowadź lewą stronę do wspólnego mianownika i uprość licznik $L(x)$, pamiętając o nawiasach przy odejmowaniu.
4. **Krok 4 – Zamiana ilorazu na iloczyn:** W dziedzinie $D$ zastąp nierówność z ułamkiem $\frac{L(x)}{M(x)}$ równoważną nierównością wielomianową dla iloczynu $L(x) \cdot M(x)$ z tym samym znakiem nierówności.
5. **Krok 5 – Wykres znaków i konfrontacja z dziedziną $D$:** Rozłóż $L(x)$ i $M(x)$ na czynniki, odczytaj zbiór rozwiązań nierówności wielomianowej $L(x) \cdot M(x)$ i weź jego **część wspólną z dziedziną $D$**. Wszystkie miejsca zerowe mianownika $M(x)$ muszą pozostać wykluczone!

```recap
title: Przypomnienie – nierówność kwadratowa i wykres znaków wielomianu
prompt: Po zamianie ilorazu na iloczyn dostajesz nierówność kwadratową albo wielomianową wyższego stopnia. Otwórz kartę, jeśli chcesz odświeżyć czytanie wykresu znaków.
tabs:
  - label: Nierówność kwadratowa
    text: 'Gdy iloczyn $L(x) \cdot M(x)$ jest stopnia drugiego, szkicujesz parabolę: dla współczynnika wiodącego $a > 0$ ramiona idą w górę (wartości dodatnie na zewnątrz przedziału między pierwiastkami, ujemne między pierwiastkami), a dla $a < 0$ ramiona idą w dół.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Otwórz lekcję o nierównościach kwadratowych
  - label: Wykres znaków wielomianu
    text: 'Dla iloczynu stopnia trzeciego lub wyższego zaznaczasz pierwiastki na osi, startujesz z prawej strony (od góry, gdy współczynnik przy najwyższej potędze $x$ jest dodatni; od dołu, gdy ujemny) i w każdym pierwiastku nieparzystej krotności przebijasz oś, a w pierwiastku parzystej krotności odbijasz wykres.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wielomianowe-krok-po-kroku
    linkLabel: Otwórz lekcję o nierównościach wielomianowych
```

## Trzy przykłady krok po kroku – od pułapki ze wstępu po wspólny czynnik

Wróćmy teraz do nierówności ze wstępu lekcji i rozwiążmy ją bezbłędnie metodą pięciu kroków. Zwróć szczególną uwagę na oba krańce końcowego przedziału!

```derivation
title: 'Przykład 1 – rozbrojenie pułapki ze wstępu'
intro: 'Rozwiąż nierówność wymierną $\frac{x + 2}{x - 3} \ge 2$ i sprawdź, dlaczego lewy kraniec przedziału jest otwarty mimo znaku $\ge$.'
task: '\frac{x + 2}{x - 3} \ge 2'
idea: 'Nie mnożymy przez mianownik $(x - 3)$. Najpierw wyznaczamy dziedzinę, przenosimy $2$ na lewą stronę, sprowadzamy lewą stronę do jednego ułamka, zamieniamy iloraz na iloczyn i na końcu wykluczamy liczbę $3$ z dziedziny.'
steps:
  - text: 'Wykluczamy zero mianownika:'
    eq: 'x - 3 \neq 0 \implies x \neq 3 \implies D = \mathbb{R} \setminus \{3\}'
    op: 'Przenosimy liczbę $2$ na lewą stronę nierówności (odejmujemy $2$ od obu stron)'
    why: 'Odejmowanie tej samej liczby od obu stron nigdy nie zmienia znaku nierówności, a po prawej stronie uzyskujemy zero, względem którego możemy badać znak ułamka.'
  - eq: '\frac{x + 2}{x - 3} - 2 \ge 0'
    op: 'Zapisujemy liczbę $2$ jako ułamek o mianowniku $(x - 3)$'
    why: 'Ponieważ w dziedzinie $D$ zachodzi $x - 3 \neq 0$, możemy rozszerzyć $2 = \frac{2}{1}$ przez $(x - 3)$, otrzymując $\frac{2(x - 3)}{x - 3}$.'
  - eq: '\frac{x + 2}{x - 3} - \frac{2(x - 3)}{x - 3} \ge 0'
    op: 'Łączymy oba ułamki nad jedną kreską ułamkową'
    why: 'Mianowniki są już jednakowe; znak minus stoi przed całym iloczynem $2(x - 3)$, więc należy pomnożyć przez $-2$ oba wyrazy w nawiasie.'
  - eq: '\frac{x + 2 - 2(x - 3)}{x - 3} \ge 0'
    op: 'Wymnażamy $-2(x - 3) = -2x + 6$'
    why: 'Iloczyn dwóch liczb ujemnych $(-2) \cdot (-3)$ daje $+6$. Pominięcie tej zmiany znaku dałoby błędny wyraz wolny $-4$.'
  - eq: '\frac{x + 2 - 2x + 6}{x - 3} \ge 0'
    op: 'Redukujemy wyrazy podobne w liczniku ($x - 2x = -x$ oraz $2 + 6 = 8$)'
  - eq: '\frac{-x + 8}{x - 3} \ge 0'
    op: 'Zamieniamy znak ilorazu na znak iloczynu (mnożymy obie strony przez $(x - 3)^2 > 0$)'
    why: 'Dla każdego $x \in D$ zachodzi $(x - 3)^2 > 0$, więc mnożenie przez kwadrat mianownika jest równoważne w dziedzinie $D$ i nie zmienia znaku nierówności.'
  - eq: '(-x + 8)(x - 3) \ge 0'
    op: 'Mnożymy obie strony przez $-1$, aby wygładzić znak przy $x$, i ODWRACAMY znak $\ge$ na $\le$'
    why: 'Wyrażenie $-x + 8$ po pomnożeniu przez $-1$ staje się wygodnym czynnikiem $(x - 8)$, dzięki czemu współczynnik przy $x^2$ wynosi $+1$ (ramiona paraboli w górę). Mnożenie przez liczbę ujemną $-1$ wymaga jednak odwrócenia znaku nierówności!'
  - eq: '(x - 8)(x - 3) \le 0'
    op: 'Odczytujemy z wykresu paraboli o ramionach w górę i pierwiastkach $3$ oraz $8$'
    why: 'Parabola $y = (x - 8)(x - 3)$ leży na osi $OX$ lub pod nią dokładnie między pierwiastkami: dla $x \in [3;\; 8]$.'
  - eq: 'x \in [3;\; 8] \cap \bigl(\mathbb{R} \setminus \{3\}\bigr)'
    op: 'Konfrontujemy wynik z dziedziną $D = \mathbb{R} \setminus \{3\}$'
    why: 'Liczba $x = 3$ zeruje mianownik wyjściowej nierówności, więc musi zostać wyrzucona (nawias okrągły!). Liczba $x = 8$ zeruje tylko licznik $-x + 8$, daje $\frac{10}{5} = 2 \ge 2$, więc zostaje w rozwiązaniu (nawias kwadratowy).'
final: 'x \in (3;\; 8]'
result: 'Sprawdź punkty testowe: dla $x = 0$ (poza zbiorem) mamy $-\frac{2}{3} \not\ge 2$; dla $x = 4$ (w zbiorze) mamy $\frac{6}{1} = 6 \ge 2$; dla $x = 8$ mamy $\frac{10}{5} = 2 \ge 2$; dla $x = 9$ (poza zbiorem) mamy $\frac{11}{6} < 2$.'
```

W drugim przykładzie po lewej stronie stoją od razu dwa ułamki o różnych mianownikach. Zastosujemy dokładnie to uproszczenie, które wyprowadziliśmy wcześniej, a potem zbudujemy wykres znaków dla wielomianu stopnia trzeciego.

```derivation
title: 'Przykład 2 – nierówność z różnicą dwóch ułamków'
intro: 'Rozwiąż nierówność wymierną $\frac{x + 1}{x + 2} - \frac{x - 1}{x + 1} > 0$.'
task: '\frac{x + 1}{x + 2} - \frac{x - 1}{x + 1} > 0'
idea: 'Prawa strona wynosi już $0$. Wyznaczamy dziedzinę z obu mianowników, sprowadzamy lewą stronę do jednego ułamka (z nawiasem po znaku minus), zamieniamy iloraz na iloczyn trzech czynników liniowych i odczytujemy wynik z wykresu znaków.'
steps:
  - text: 'Wykluczamy zera obu mianowników:'
    eq: '\begin{gathered} x + 2 \neq 0 \;\text{ oraz }\; x + 1 \neq 0 \\ D = \mathbb{R} \setminus \{-2,\; -1\} \end{gathered}'
    op: 'Rozszerzamy oba ułamki do wspólnego mianownika $(x + 2)(x + 1)$'
    why: 'Każdy z dwóch mianowników jest wielomianem pierwszego stopnia o innym miejscu zerowym, więc wspólnym mianownikiem jest ich iloczyn. Pierwszy ułamek rozszerzamy przez $(x + 1)$, a drugi przez $(x + 2)$ – oba czynniki są niezerowe w dziedzinie $D$.'
  - eq: '\frac{(x + 1)(x + 1)}{(x + 2)(x + 1)} - \frac{(x - 1)(x + 2)}{(x + 2)(x + 1)} > 0'
    op: 'Łączymy ułamki nad jedną kreską, chroniąc drugi iloczyn nawiasem'
  - eq: '\frac{(x + 1)^2 - (x - 1)(x + 2)}{(x + 2)(x + 1)} > 0'
    op: 'Rozwijamy oba składniki w liczniku, zostawiając drugi w nawiasie'
    why: 'Z kwadratu sumy $(x + 1)^2 = x^2 + 2x + 1$, a z wymnożenia nawiasów $(x - 1)(x + 2) = x^2 + 2x - x - 2 = x^2 + x - 2$.'
  - eq: '\frac{(x^2 + 2x + 1) - (x^2 + x - 2)}{(x + 2)(x + 1)} > 0'
    op: 'Opuszczamy nawias po minusie i redukujemy wyrazy podobne'
    why: 'Otrzymujemy $x^2 + 2x + 1 - x^2 - x + 2 = x + 3$. Zauważ, że $x^2$ się redukuje, a $-(-2)$ daje $+2$, stąd wyraz wolny to $1 + 2 = 3$.'
  - eq: '\frac{x + 3}{(x + 2)(x + 1)} > 0'
    op: 'Zamieniamy znak ilorazu na znak iloczynu (mnożymy przez $[(x + 2)(x + 1)]^2 > 0$)'
    why: 'W dziedzinie $D$ kwadrat mianownika jest ściśle dodatni, więc znak nierówności $>$ pozostaje bez zmian.'
  - eq: '(x + 3)(x + 2)(x + 1) > 0'
    op: 'Odczytujemy pierwiastki ($-3$, $-2$, $-1$) i rysujemy wykres znaków od prawej strony nad osią'
    why: 'Wszystkie trzy pierwiastki są pojedyncze (krotność $1$ – nieparzysta), a współczynnik przy $x^3$ wynosi $+1 > 0$. Wykres fali startuje z prawej nad osią $OX$ i w każdym pierwiastku przebija oś: nad osią dla $x > -1$, pod osią dla $x \in (-2;\; -1)$, nad osią dla $x \in (-3;\; -2)$, pod osią dla $x < -3$.'
  - eq: '\text{Z wykresu znaków: } x \in (-3;\; -2) \cup (-1;\; +\infty)'
    op: 'Konfrontujemy wynik z dziedziną $D = \mathbb{R} \setminus \{-2,\; -1\}$'
    why: 'Nierówność jest ostra ($>$), więc wszystkie trzy krańce $-3$, $-2$ i $-1$ są otwarte. Punkty $-2$ i $-1$ spoza dziedziny nie należą do otrzymanej sumy przedziałów, więc cały zbiór spełnia założenia dziedziny.'
final: 'x \in (-3;\; -2) \cup (-1;\; +\infty)'
result: 'Szybka weryfikacja znaków w oryginalnej nierówności: dla $x = -2{,}5 \in (-3;\; -2)$ dostajemy $\frac{-1{,}5}{-0{,}5} - \frac{-3{,}5}{-1{,}5} = 3 - \frac{7}{3} = \frac{2}{3} > 0$ (prawda); dla $x = -1{,}5 \in (-2;\; -1)$ dostajemy $\frac{-0{,}5}{0{,}5} - \frac{-2{,}5}{-0{,}5} = -1 - 5 = -6 < 0$ (fałsz); dla $x = 0 \in (-1;\; +\infty)$ dostajemy $\frac{1}{2} - (-1) = \frac{3}{2} > 0$ (prawda).'
```

Trzeci przykład to klasyczna pułapka maturalna: ten sam czynnik $(x - 2)$ pojawia się jednocześnie w liczniku i w mianowniku. Zobacz, co dzieje się wtedy z parzystą krotnością i dziurką w dziedzinie!

```derivation
title: 'Przykład 3 – wspólny czynnik w liczniku i mianowniku oraz parzysta krotność'
intro: 'Rozwiąż nierówność $\frac{x^2 - 4}{x^2 - 3x + 2} \le 0$.'
task: '\frac{x^2 - 4}{x^2 - 3x + 2} \le 0'
idea: 'Najpierw rozkładamy licznik i mianownik na czynniki oraz zapisujemy dziedzinę. Po zamianie ilorazu na iloczyn czynnik $(x - 2)$ pojawia się w kwadracie (krotność parzysta) – pokażemy dokładnie, jak dziurka w dziedzinie $x \neq 2$ współgra z odbiciem fali.'
steps:
  - eq: '\frac{x^2 - 4}{x^2 - 3x + 2} \le 0'
    op: 'Rozkładamy licznik ze wzoru na różnicę kwadratów, a mianownik na postać iloczynową'
    why: 'W liczniku $x^2 - 4 = (x - 2)(x + 2)$. W mianowniku $x^2 - 3x + 2$ ma wyróżnik $\Delta = (-3)^2 - 4 \cdot 1 \cdot 2 = 1$ oraz pierwiastki $x_1 = \frac{3 - 1}{2} = 1$ i $x_2 = \frac{3 + 1}{2} = 2$, więc $x^2 - 3x + 2 = (x - 1)(x - 2)$.'
  - eq: '\frac{(x - 2)(x + 2)}{(x - 1)(x - 2)} \le 0'
    op: 'Wyznaczamy dziedzinę ZANIM wykonamy jakiekolwiek skracanie lub mnożenie'
    why: 'Liczby $x = 1$ oraz $x = 2$ zerują wyjściowy mianownik – obie muszą pozostać poza ostatecznym zbiorem rozwiązań, nawet jeśli nierówność jest nieostra ($\le$).'
  - eq: '(x - 1)(x - 2) \neq 0 \implies D = \mathbb{R} \setminus \{1,\; 2\}'
    op: 'W dziedzinie $D$ zamieniamy znak ilorazu na znak iloczynu'
    why: 'Mnożymy obie strony nierówności przez kwadrat mianownika $[(x - 1)(x - 2)]^2 > 0$, co w dziedzinie $D$ zachowuje zwrot nierówności.'
  - eq: '(x - 2)(x + 2)(x - 1)(x - 2) \le 0'
    op: 'Zapisujemy powtarzający się czynnik $(x - 2)$ w kwadracie'
  - eq: '(x + 2)(x - 1)(x - 2)^2 \le 0'
    op: 'Analizujemy pierwiastki, ich krotności i odczytujemy rozwiązanie nierówności wielomianowej z wykresu znaków'
    why: 'Współczynnik wiodący wynosi $+1 > 0$ (start z prawej strony nad osią). Pierwiastek $x = 2$ ma krotność parzystą ($2$), więc wykres dotyka osi w punkcie $x = 2$ i odbija się z powrotem nad oś (wartości są dodatnie na $(2;\; +\infty)$ oraz na $(1;\; 2)$). Pierwiastki $x = 1$ oraz $x = -2$ są pojedyncze, więc wykres przebija oś: schodzi pod oś na $(-2;\; 1)$ i wraca nad oś na $(-\infty;\; -2)$.'
  - eq: '\text{Z samej nierówności wielomianowej: } x \in [-2;\; 1] \cup \{2\}'
    op: 'Konfrontujemy wynik z dziedziną $D = \mathbb{R} \setminus \{1,\; 2\}$'
    why: 'W nierówności wielomianowej punkt $x = 2$ byłby izolowanym rozwiązaniem (bo tam wielomian wynosi $0 \le 0$). W nierówności wymiernej jednak $x = 2 \notin D$ oraz $x = 1 \notin D$ – oba te punkty wyrzucamy! Zostaje jedynie $x = -2 \in D$ (zeruje wyłącznie licznik) wraz z wnętrzem przedziału $(-2;\; 1)$.'
  - eq: '\begin{gathered} x \in \bigl([-2;\; 1] \cup \{2\}\bigr) \\ \cap \bigl(\mathbb{R} \setminus \{1,\; 2\}\bigr) \end{gathered}'
    op: 'Odrzucamy punkty $1$ i $2$ spoza dziedziny i zapisujemy ostateczny przedział'
final: 'x \in [-2;\; 1)'
result: 'Alternatywnie: po wcześniejszym zapisaniu dziedziny $D = \mathbb{R} \setminus \{1,\; 2\}$ w dziedzinie zachodzi $x - 2 \neq 0$, więc wolno skrócić ułamek do $\frac{x + 2}{x - 1} \le 0$, co daje $(x + 2)(x - 1) \le 0$, czyli $x \in [-2;\; 1]$, a po uwzględnieniu $D$ dokładnie $x \in [-2;\; 1)$.'
```

```callout
kind: uwaga
title: Co by się zmieniło, gdyby w Przykładzie 3 stał znak ≥ 0?
text: |
  Zobacz, jak groźne byłoby zapomnienie o dziurce $x \neq 2$ w nierówności z przeciwnym zwrotem:

  $$
  \frac{x^2 - 4}{x^2 - 3x + 2} \ge 0
  $$

  Po rozłożeniu i wyznaczeniu dziedziny $D = \mathbb{R} \setminus \{1,\; 2\}$ otrzymujemy $(x + 2)(x - 1)(x - 2)^2 \ge 0$. Z wykresu znaków odczytujemy $(-\infty;\; -2] \cup [1;\; +\infty)$. Po wyrzuceniu obu dziurek z dziedziny ($x \neq 1$ oraz **$x \neq 2$**) przedział od $1$ do $+\infty$ rozcina się na dwie części:

  $$
  x \in (-\infty;\; -2] \cup (1;\; 2) \cup (2;\; +\infty)
  $$

  Punkt $x = 2$ leży wewnątrz przedziału $(1;\; +\infty)$, dlatego wykluczenie go w ostatnim kroku jest absolutnie konieczne!
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania na kartce, pilnując wszystkich pięciu kroków i sprawdzając dziedzinę przed każdą odpowiedzią, a następnie odsłoń rozwiązanie krok po kroku.

```reveal
title: 'Zadanie 1 – równanie wymierne ze wspólnym czynnikiem'
prompt: 'Rozwiąż równanie wymierne $\frac{(x^2 - 9)(x - 1)}{(x + 3)(x - 5)} = 0$.'
hint: 'Zanim rozłożysz $x^2 - 9$ i porównasz czynniki, najpierw wyznacz dziedzinę z mianownika $(x + 3)(x - 5) \neq 0$. Jeden z pierwiastków licznika wpadnie w dziurkę dziedziny!'
idea: 'Wyznaczamy dziedzinę równania, rozkładamy licznik na czynniki ze wzoru na różnicę kwadratów, przyrównujemy licznik do zera i konfrontujemy każdego kandydata z dziedziną.'
steps:
  - text: 'Wyznaczamy dziedzinę równania z wyjściowego mianownika:'
    eq: '(x + 3)(x - 5) \neq 0 \implies x \neq -3 \;\text{ oraz }\; x \neq 5'
    op: 'Zatem dziedzina to $D = \mathbb{R} \setminus \{-3,\; 5\}$; w dziedzinie $D$ przyrównujemy licznik do zera'
    why: 'W dziedzinie $D$ mianownik jest niezerowy, więc cały ułamek wynosi zero wtedy i tylko wtedy, gdy licznik wynosi zero.'
  - eq: '(x^2 - 9)(x - 1) = 0'
    op: 'Rozkładamy $x^2 - 9$ ze wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$'
  - eq: '(x - 3)(x + 3)(x - 1) = 0'
    op: 'Odczytujemy wszystkich trzech kandydatów z zerowania poszczególnych nawiasów'
  - eq: 'x = 3 \quad \text{lub} \quad x = -3 \quad \text{lub} \quad x = 1'
    op: 'Sprawdzamy przynależność każdego kandydata do dziedziny $D = \mathbb{R} \setminus \{-3,\; 5\}$'
    why: 'Kandydat $x = -3$ wypada z dziedziny (jest pierwiastkiem obcym). Liczby $x = 1$ oraz $x = 3$ należą do $D$, więc obie są rozwiązaniami równania.'
final: 'x \in \{1,\; 3\}'
```

```reveal
title: 'Zadanie 2 – nierówność wymierna z liczbą po prawej stronie'
prompt: 'Rozwiąż nierówność $\frac{2x - 1}{x + 2} \le 1$.'
hint: 'Nie mnóż przez $(x + 2)$! Wyznacz dziedzinę, przenieś $1$ na lewą stronę, sprowadź do wspólnego mianownika $(x + 2)$ (pamiętając o nawiasie po minusie!) i zamień iloraz na iloczyn.'
idea: 'Wykluczamy $x = -2$, przenosimy jedynkę na lewą stronę, upraszczamy pojedynczy ułamek i zamieniamy znak ilorazu na znak iloczynu.'
steps:
  - text: 'Wykluczamy zero mianownika:'
    eq: 'x + 2 \neq 0 \implies x \neq -2 \implies D = \mathbb{R} \setminus \{-2\}'
    op: 'Odejmujemy $1$ od obu stron nierówności'
    why: 'Potrzebujemy zera po prawej stronie, żeby móc zastosować regułę znaków dla ilorazu i iloczynu.'
  - eq: '\frac{2x - 1}{x + 2} - 1 \le 0'
    op: 'Zapisujemy $1$ jako $\frac{x + 2}{x + 2}$ i łączymy ułamki z nawiasem po znaku minus'
    why: 'W dziedzinie $D$ mianownik $(x + 2)$ jest niezerowy, więc $\frac{x + 2}{x + 2} = 1$. Nawias po minusie chroni oba wyrazy wyrażenia $(x + 2)$.'
  - eq: '\frac{(2x - 1) - (x + 2)}{x + 2} \le 0'
    op: 'Opuszczamy nawiasy ($2x - 1 - x - 2$) i redukujemy wyrazy podobne'
  - eq: '\frac{x - 3}{x + 2} \le 0'
    op: 'Mnożymy obie strony przez $(x + 2)^2 > 0$ (zamiana ilorazu na iloczyn w dziedzinie $D$)'
    why: 'Kwadrat mianownika jest ściśle dodatni dla każdego $x \in D$, więc znak $\le$ nie ulega zmianie.'
  - eq: '(x - 3)(x + 2) \le 0'
    op: 'Odczytujemy rozwiązanie z paraboli o ramionach w górę (pierwiastki $-2$ oraz $3$)'
    why: 'Parabola leży na osi lub pod osią na przedziale $[-2;\; 3]$.'
  - eq: 'x \in [-2;\; 3] \cap \bigl(\mathbb{R} \setminus \{-2\}\bigr)'
    op: 'Wykluczamy $x = -2$ z dziedziny (kraniec $x = 3$ zeruje tylko licznik, więc zostaje)'
final: 'x \in (-2;\; 3]'
```

```reveal
title: 'Zadanie 3 – różnica dwóch ułamków większa od zera'
prompt: 'Rozwiąż nierówność $\frac{3}{x - 1} - \frac{2}{x + 2} > 0$.'
hint: 'Wyznacz dziedzinę z obu mianowników, sprowadź lewą stronę do wspólnego mianownika $(x - 1)(x + 2)$, uważaj na znak przy mnożeniu $-2 \cdot (-1)$, a potem narysuj wykres znaków dla iloczynu trzech czynników.'
idea: 'Prawa strona wynosi już $0$. Łączymy ułamki nad wspólnym mianownikiem $(x - 1)(x + 2)$, zamieniamy iloraz na iloczyn i odczytujemy przedziały dodatnie z wykresu znaków wielomianu 3. stopnia.'
steps:
  - text: 'Wykluczamy zera obu mianowników:'
    eq: '\begin{gathered} x - 1 \neq 0 \;\text{ oraz }\; x + 2 \neq 0 \\ D = \mathbb{R} \setminus \{-2,\; 1\} \end{gathered}'
    op: 'Rozszerzamy oba ułamki do wspólnego mianownika $(x - 1)(x + 2)$'
  - eq: '\frac{3(x + 2)}{(x - 1)(x + 2)} - \frac{2(x - 1)}{(x - 1)(x + 2)} > 0'
    op: 'Zapisujemy licznik nad jedną kreską ułamkową'
  - eq: '\frac{3(x + 2) - 2(x - 1)}{(x - 1)(x + 2)} > 0'
    op: 'Wymnażamy oba nawiasy w liczniku, pilnując znaku $-2 \cdot (-1) = +2$'
    why: 'Mnożymy $3 \cdot x + 3 \cdot 2 = 3x + 6$ oraz $-2 \cdot x + (-2) \cdot (-1) = -2x + 2$.'
  - eq: '\frac{3x + 6 - 2x + 2}{(x - 1)(x + 2)} > 0'
    op: 'Redukujemy wyrazy podobne w liczniku: $3x - 2x = x$ oraz $6 + 2 = 8$'
  - eq: '\frac{x + 8}{(x - 1)(x + 2)} > 0'
    op: 'Zamieniamy znak ilorazu na znak iloczynu (mnożymy przez $[(x - 1)(x + 2)]^2 > 0$ w $D$)'
  - eq: '(x + 8)(x - 1)(x + 2) > 0'
    op: 'Rysujemy wykres znaków dla pierwiastków pojedynczych $-8$, $-2$ i $1$'
    why: 'Współczynnik wiodący wynosi $+1 > 0$, więc startujemy z prawej strony nad osią $OX$. Każdy z trzech pierwiastków ma krotność $1$ (przebicie osi), zatem wykres leży nad osią dla $x \in (-8;\; -2)$ oraz dla $x \in (1;\; +\infty)$. Nierówność jest ostra, więc liczby $-2$ i $1$ (spoza dziedziny) są już wykluczone.'
final: 'x \in (-8;\; -2) \cup (1;\; +\infty)'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – nierówności wymierne bez pułapek'
questions:
  - question: 'Dlaczego w nierówności $\frac{x + 5}{x - 4} > 1$ nie wolno w pierwszym kroku pomnożyć obu stron przez $(x - 4)$?'
    options:
      - text: 'Ponieważ w nierównościach nigdy nie wolno mnożyć obu stron przez żadne wyrażenie zawierające zmienną $x$.'
        feedback: 'Wolno mnożyć przez wyrażenie ze zmienną $x$, jeśli ma ono stały, znany znak – na przykład przez $(x - 4)^2 > 0$ (w dziedzinie) albo przez $x^2 + 1 > 0$.'
      - text: 'Ponieważ znak wyrażenia $(x - 4)$ zależy od $x$: dla $x > 4$ jest dodatni, a dla $x < 4$ ujemny, więc nie wiadomo, czy należy odwrócić znak nierówności.'
        correct: true
      - text: 'Ponieważ liczba $1$ po prawej stronie nie jest zerem, więc mnożenie daje wynik ujemny.'
        feedback: 'Sama liczba $1$ nie zabrania mnożenia przez liczbę dodatnią (np. pomnożenie przez $2$ byłoby poprawne). Problemem jest nieznany znak mianownika $(x - 4)$.'
      - text: 'Ponieważ ułamek $\frac{x + 5}{x - 4}$ nie ma dziedziny w zbiorze liczb rzeczywistych.'
        feedback: 'Ułamek ma dziedzinę $D = \mathbb{R} \setminus \{4\}$ – kłopotem jest zmienność znaku mianownika w tej dziedzinie.'
    explanation: 'Mnożenie nierówności przez liczbę dodatnią zachowuje zwrot nierówności, a przez liczbę ujemną go odwraca. Ponieważ $(x - 4)$ bywa dodatnie (gdy $x > 4$) i ujemne (gdy $x < 4$), nie można wykonać jednego wspólnego mnożenia bez rozbicia na przypadki – znacznie bezpieczniej jest przenieść $1$ na lewą stronę i zamienić iloraz na iloczyn.'
  - question: 'Który zbiór jest zbiorem wszystkich rozwiązań równania $\frac{(x - 4)(x + 1)}{(x - 4)(x + 5)} = 0$?'
    options:
      - text: '$\{-1,\; 4\}$'
        feedback: 'Sprawdź dziedzinę przed przyrównaniem licznika do zera! Dla $x = 4$ mianownik wynosi $0$.'
      - text: '$\{-5,\; -1,\; 4\}$'
        feedback: 'Liczby $-5$ oraz $4$ zerują mianownik, więc w ogóle nie należą do dziedziny równania.'
      - text: '$\emptyset$'
        feedback: 'Podstaw $x = -1$ do równania wyjściowego: w liczniku wychodzi $0$, a w mianowniku $(-5) \cdot 4 = -20 \neq 0$.'
      - text: '$\{-1\}$'
        correct: true
    explanation: 'Dziedzina równania to $D = \mathbb{R} \setminus \{-5,\; 4\}$. Licznik zeruje się dla $x = 4$ oraz $x = -1$. Liczba $x = 4$ wypada z dziedziny (pierwiastek obcy), więc jedynym rozwiązaniem jest $x = -1$.'
  - question: 'Które wyrażenie jest równe różnicy $\frac{2x + 1}{x} - \frac{x - 3}{x}$ dla każdego $x \neq 0$?'
    options:
      - text: '$\frac{x + 4}{x}$'
        correct: true
      - text: '$\frac{x - 2}{x}$'
        feedback: 'Zapomniano o ukrytym nawiasie nad kreską ułamkową! Znak minus przed drugim ułamkiem zmienia $-3$ na $+3$.'
      - text: '$\frac{3x - 2}{x}$'
        feedback: 'To wynik dodawania liczników (z błędem przy pierwszym wyrazie), a między ułamkami stoi odejmowanie.'
      - text: '$\frac{x + 4}{2x}$'
        feedback: 'Przy odejmowaniu ułamków o jednakowych mianownikach mianownik pozostaje bez zmian – nie dodajemy mianowników.'
    explanation: 'Zapisujemy licznik drugiego ułamka w nawiasie: $\frac{(2x + 1) - (x - 3)}{x} = \frac{2x + 1 - x + 3}{x} = \frac{x + 4}{x}$.'
  - question: 'Który przedział jest zbiorem rozwiązań nierówności $\frac{x - 5}{x + 1} \le 0$?'
    options:
      - text: '$[-1;\; 5]$'
        feedback: 'Dla $x = -1$ mianownik $(x + 1)$ wynosi zero! Zera mianownika nigdy nie domykamy nawiasem kwadratowym.'
      - text: '$(-1;\; 5)$'
        feedback: 'Nierówność ma znak $\le 0$, a dla $x = 5$ ułamek wynosi $\frac{0}{6} = 0$, więc liczba $5$ spełnia nierówność.'
      - text: '$(-1;\; 5]$'
        correct: true
      - text: '$(-\infty;\; -1) \cup [5;\; +\infty)$'
        feedback: 'Na zewnątrz przedziału iloczyn $(x - 5)(x + 1)$ jest dodatni, a szukamy wartości niedodatnich ($\le 0$).'
    explanation: 'Dziedzina to $D = \mathbb{R} \setminus \{-1\}$. Zamiana ilorazu na iloczyn daje $(x - 5)(x + 1) \le 0$, czyli $x \in [-1;\; 5]$. Po wykluczeniu $x = -1$ z dziedziny otrzymujemy $(-1;\; 5]$.'
  - question: 'Rozważ nierówność $\frac{(x - 1)(x + 3)}{(x - 1)^2} \ge 0$. Które zdanie o liczbie $x = 1$ jest prawdziwe?'
    options:
      - text: 'Liczba $x = 1$ należy do zbioru rozwiązań, ponieważ zeruje licznik, a nierówność jest nieostra ($\ge$).'
        feedback: 'Liczba $x = 1$ jednocześnie zeruje mianownik $(x - 1)^2$, więc dla $x = 1$ lewa strona w ogóle nie ma sensu liczbowego.'
      - text: 'Liczba $x = 1$ nie należy do zbioru rozwiązań, ponieważ wypada z dziedziny (zeruje mianownik).'
        correct: true
      - text: 'Liczba $x = 1$ należy do zbioru rozwiązań po skróceniu czynnika $(x - 1)$ w liczniku i mianowniku.'
        feedback: 'Skracanie ułamka nigdy nie powiększa jego dziedziny – zresztą nawet po skróceniu w mianowniku nadal zostaje czynnik $(x - 1)$.'
      - text: 'Liczba $x = 1$ sprawia, że nierówność nie ma żadnych rozwiązań.'
        feedback: 'Dla innych liczb z dziedziny, na przykład $x = 0$, mamy $\frac{(-1)(3)}{1} = -3 < 0$, a dla $x = 2$ mamy $\frac{1 \cdot 5}{1} = 5 \ge 0$ – rozwiązania istnieją.'
    explanation: 'Dziedzina nierówności to $D = \mathbb{R} \setminus \{1\}$. Dla każdego $x \in D$ zachodzi $(x - 1)^2 > 0$, ale samej liczby $x = 1$ podstawić nie wolno, ponieważ wywołuje dzielenie przez zero.'
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie lekcji
text: |
  - **Nigdy nie mnóż nierówności wymiernej przez mianownik o nieznanym znaku** – dla części liczb $x$ taki mianownik jest dodatni, a dla części ujemny, co psuje zwrot nierówności.
  - **Równanie $\frac{V(x)}{W(x)} = 0$** spełniają wyłącznie te zera licznika $V(x) = 0$, które nie zerują mianownika ($W(x) \neq 0$). Dziedzinę wyznaczaj **zawsze przed** skracaniem wspólnych czynników.
  - **Przy odejmowaniu wyrażeń wymiernych** traktuj kreskę ułamkową jak nawias: $\frac{A}{M} - \frac{B}{M} = \frac{A - (B)}{M}$.
  - **Pięć kroków nierówności wymiernej:** (1) dziedzina $D$, (2) zero po prawej stronie, (3) sprowadzenie lewej strony do jednego ułamka $\frac{L(x)}{M(x)}$, (4) zamiana ilorazu na iloczyn $L(x) \cdot M(x)$ (uzasadniona mnożeniem przez $[M(x)]^2 > 0$), (5) wykres znaków i część wspólna z dziedziną $D$.
  - **Zera mianownika to zawsze puste kółka** (nawias okrągły), nawet przy nierównościach nieostrych $\le$ oraz $\ge$ i nawet wtedy, gdy ten sam czynnik występuje także w liczniku.
```
