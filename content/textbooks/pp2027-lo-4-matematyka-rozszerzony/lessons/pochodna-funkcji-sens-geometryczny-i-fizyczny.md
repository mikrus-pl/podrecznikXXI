---
title: 'Pochodna funkcji: jak prędkość chwilowa i nachylenie stycznej są tym samym pojęciem?'
requirements: ["III.9"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest iloraz różnicowy oraz definicja pochodnej funkcji w punkcie jako granicy tego ilorazu,
  - zinterpretujesz pochodną fizycznie jako prędkość chwilową oraz chwilową szybkość zmian wielkości,
  - zinterpretujesz pochodną geometrycznie jako współczynnik kierunkowy stycznej i tangens kąta jej nachylenia do osi Ox,
  - obliczysz pochodną prostych funkcji bezpośrednio z definicji oraz rozpoznasz sytuację, w której pochodna w punkcie nie istnieje.
keywords: [pochodna funkcji, iloraz różnicowy, prędkość chwilowa, styczna do wykresu, sieczna, współczynnik kierunkowy stycznej, kąt nachylenia stycznej, funkcja różniczkowalna]
---

## Jak zmierzyć prędkość w jednej, pojedynczej chwili?

Wyobraź sobie pociąg ruszający ze stacji po prostym torze. Droga przebyta przez ten pociąg (w metrach) po upływie $t$ sekund od startu dana jest wzorem:

$$
s(t) = 2t^2
$$

Obliczenie **średniej prędkości** pociągu między pierwszą a trzecią sekundą ruchu (od chwili $t_1 = 1\text{ s}$ do chwili $t_2 = 3\text{ s}$) nie sprawia żadnego problemu – dzielimy przyrost drogi przez czas trwania tego etapu:

$$
v_{\text{śr}} = \frac{s(3) - s(1)}{3 - 1} = \frac{18 - 2}{2} = 8\text{ m/s}
$$

A teraz postawmy pytanie, które przez wieki wprawiało w zakłopotanie fizyków i matematyków: **jaką dokładnie prędkość pokazuje prędkościomierz w jednej, konkretnej chwili $t_0 = 1\text{ s}$?** Jeśli spróbujesz wstawić do wzoru na prędkość średnią zerowy odstęp czasu $\Delta t = 0$, to w czasie równym zero pociąg przebywa zerową drogę $\Delta s = 0$, więc dostajesz pozbawiony sensu zapis $\frac{0}{0}$! Zwykła arytmetyka potrafi mierzyć średnie tempo zmian na przedziale, ale nie radzi sobie z pojedynczą chwilą.

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Pociąg – średnia prędkość na coraz krótszym odcinku
caption: 'Wykres drogi s(t) = 2t². Punkt P to chwila t = 1 s. Przesuwaj suwak h albo przeciągnij punkt Q: nachylenie prostej PQ to prędkość średnia między tymi chwilami.'
height: 460
markers: false
params: { tryb: sieczna, f: pociag }
controls:
  - { id: h, label: 'h – długość przedziału czasu', type: slider, min: -0.9, max: 2, step: 0.01, value: 2, unit: s }
  - { id: styczna, label: Pokaż położenie graniczne (styczną), type: toggle, value: false }
steps:
  - title: Średnia na dwóch sekundach
    text: 'Punkt $P$ to chwila $t = 1$, punkt $Q$ – chwila $t = 3$. Droga wzrosła o $18 - 2 = 16$ m w ciągu $2$ s: średnio $8$ m/s. Tyle wynosi nachylenie prostej $PQ$.'
    state: { h: 2, styczna: false }
  - title: Krótszy przedział
    text: 'Przedział $[1;\ 2]$: przyrost drogi $6$ m w $1$ s, czyli $6$ m/s. Prosta $PQ$ zrobiła się mniej stroma.'
    state: { h: 1, styczna: false }
  - title: Jedna dziesiąta sekundy
    text: 'Przedział $[1;\ 1{,}1]$: $0{,}42$ m w $0{,}1$ s, czyli $4{,}2$ m/s. Trójkąt przyrostów prawie zniknął, ale iloraz to wciąż zwykła liczba.'
    focus: trojkat
    state: { h: 0.1, styczna: false }
  - title: Jedna setna
    text: 'Teraz $4{,}02$ m/s. Sieczna prawie przestała się obracać.'
    state: { h: 0.01, styczna: false }
  - title: Zero sekund
    text: 'Dla $h = 0$ punkty się zlewają: $0$ m w $0$ s, czyli $\frac{0}{0}$. Ilorazu nie da się policzyć – można tylko zapytać, do czego zmierzał.'
    state: { h: 0, styczna: false }
  - title: Prędkość chwilowa
    text: 'Średnie prędkości zmierzały do $4$ m/s. To prędkość chwilowa w chwili $t = 1$ – nachylenie prostej, do której zbliżała się sieczna.'
    state: { h: 0, styczna: true }
  - title: Z drugiej strony
    text: 'Przedział przed chwilą $t = 1$, od $0{,}5$ s do $1$ s: średnio $3$ m/s. Z lewej strony średnie rosną do tych samych $4$ m/s.'
    state: { h: -0.5, styczna: true }
parts:
  - id: wykres
    name: 'Wykres drogi $s(t)$'
    text: 'Każdy punkt to chwila i droga przebyta do tej chwili. Im bardziej stromy wykres, tym szybciej jedzie pociąg.'
  - id: punkt-p
    name: 'Punkt $P$'
    text: 'Chwila $t_0 = 1$ s, w której pytamy o prędkość. Stoi w miejscu.'
  - id: punkt-q
    name: 'Punkt $Q$'
    text: 'Chwila $1 + h$. Można go przeciągać po wykresie.'
  - id: sieczna
    name: 'Sieczna $PQ$'
    text: 'Jej nachylenie to prędkość średnia na przedziale między $P$ i $Q$.'
  - id: trojkat
    name: Trójkąt przyrostów
    text: 'Poziomo przyrost czasu $h$, pionowo przyrost drogi. Ich iloraz to prędkość średnia.'
  - id: styczna
    name: Położenie graniczne
    text: 'Prosta, do której zbliża się sieczna, gdy $h \to 0$. Jej nachylenie to prędkość chwilowa.'
  - id: odczyt
    name: Rachunek
    text: 'Współrzędne punktów i iloraz różnicowy liczony na bieżąco.'
```

Sprawdźmy jednak, co się dzieje, gdy będziemy mierzyć prędkość średnią na coraz krótszych odcinkach czasu zaczynających się w chwili $t_0 = 1\text{ s}$, czyli na przedziałach $[1;\; 1 + h]$ dla malejącego przyrostu czasu $h$:

| Przedział czasu $[1;\; 1 + h]$ | Przyrost czasu $h$ | Przyrost drogi $s(1 + h) - s(1)$ | Średnia prędkość $\frac{s(1 + h) - s(1)}{h}$ |
|---|---|---|---|
| $[1;\; 2]$ | $1\text{ s}$ | $8 - 2 = 6\text{ m}$ | $6\text{ m/s}$ |
| $[1;\; 1{,}1]$ | $0{,}1\text{ s}$ | $2{,}42 - 2 = 0{,}42\text{ m}$ | $4{,}2\text{ m/s}$ |
| $[1;\; 1{,}01]$ | $0{,}01\text{ s}$ | $2{,}0402 - 2 = 0{,}0402\text{ m}$ | $4{,}02\text{ m/s}$ |
| $[1;\; 1{,}001]$ | $0{,}001\text{ s}$ | $2{,}004002 - 2 = 0{,}004002\text{ m}$ | $4{,}002\text{ m/s}$ |

Zobacz tę niezwykłą regularność! Im krótsze okno pomiarowe $h$ bierzemy, tym bliżej liczby **$4\text{ m/s}$** stabilizuje się średnia prędkość pociągu. Tę właśnie granicę średnich prędkości przy $h \to 0$ nazywamy **prędkością chwilową** – a w matematyce **pochodną funkcji** $s(t)$ w punkcie $t_0 = 1$. Co więcej, za chwilę przekonasz się, że dokładnie ta sama granica wyznacza nachylenie prostej stycznej do wykresu funkcji!

```recap
title: Zanim zaczniesz – przypomnij sobie współczynnik kierunkowy i tangens kąta
prompt: Otwórz wybraną kartę, aby odświeżyć wiedzę o prostych i trygonometrii z poziomu podstawowego.
tabs:
  - label: Równanie prostej i współczynnik kierunkowy
    text: 'Prosta przechodząca przez dwa punkty $P = (x_1,\; y_1)$ i $Q = (x_2,\; y_2)$ (przy $x_1 \neq x_2$) ma współczynnik kierunkowy $a = \frac{y_2 - y_1}{x_2 - x_1}$. Współczynnik $a$ mówi, o ile zmienia się $y$, gdy $x$ rośnie o $1$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Wróć do równania prostej
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym tangens kąta ostrego $\alpha$ jest ilorazem długości przyprostokątnej naprzeciw kąta do przyprostokątnej przy kącie. Warto zapamiętać: $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$, $\operatorname{tg} 45^\circ = 1$, $\operatorname{tg} 60^\circ = \sqrt{3}$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Trygonometria kątów rozwartych
    text: 'Dla kąta rozwartego $\alpha \in (90^\circ,\; 180^\circ)$ tangens jest ujemny i zachodzi wzór $\operatorname{tg}(180^\circ - \beta) = -\operatorname{tg} \beta$ (na przykład $\operatorname{tg} 135^\circ = -1$, $\operatorname{tg} 120^\circ = -\sqrt{3}$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kątów 0°–180°
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Współczynnik kierunkowy prostej przechodzącej przez dwa bliskie punkty wykresu to dokładnie nasz ułamek $\frac{f(x_0 + h) - f(x_0)}{h}$, a jego granica przy $h \to 0$ jest równa $\operatorname{tg} \alpha$, gdzie $\alpha$ jest kątem nachylenia stycznej do osi $Ox$.'
```

## Iloraz różnicowy i definicja pochodnej funkcji w punkcie

Uogólnijmy teraz nasz rachunek dla pociągu na dowolną funkcję $f$, określoną w pewnym otoczeniu ustalonego punktu $x_0$. Wybierzmy niewielki, niezerowy przyrost argumentu $h \neq 0$ (taki, aby punkt $x_0 + h$ nadal leżał w tym otoczeniu), dzięki czemu otrzymujemy drugi argument $x_0 + h$. Wartość funkcji zmienia się wówczas o różnicę $f(x_0 + h) - f(x_0)$.

Iloraz przyrostu wartości funkcji do przyrostu argumentu:

$$
\frac{f(x_0 + h) - f(x_0)}{h}
$$

nazywamy **ilorazem różnicowym** funkcji $f$ w punkcie $x_0$ (dla przyrostu $h$). Oznacza on **średnią szybkość zmian** funkcji $f$ między argumentem $x_0$ a argumentem $x_0 + h$. Gdy podstawimy $x = x_0 + h$ (wtedy $h = x - x_0$), ten sam iloraz różnicowy przyjmuje równoważną postać $\frac{f(x) - f(x_0)}{x - x_0}$.

```callout
kind: definicja
title: Pochodna funkcji w punkcie
text: |
  **Pochodną funkcji $f$ w punkcie $x_0$** nazywamy skończoną granicę ilorazu różnicowego przy przyroście $h$ dążącym do zera (o ile ta granica istnieje):

  $$
  f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}
  $$

  Jeśli ta skończona granica istnieje, mówimy, że funkcja $f$ jest **różniczkowalna w punkcie $x_0$**. Gdy pochodna istnieje w każdym punkcie pewnego zbioru $D'$, przyporządkowanie $x \mapsto f'(x)$ tworzy nową funkcję zwaną **funkcją pochodną** (lub krótko: pochodną funkcji $f$).
```

Zauważ, że dla każdej funkcji ciągłej w punkcie $x_0$ (a tylko takie funkcje mogą mieć w tym punkcie pochodną) przy $h \to 0$ stajemy przed symbolem nieoznaczonym $\left[\frac{0}{0}\right]$ – ponieważ zarówno licznik $f(x_0 + h) - f(x_0)$, jak i mianownik $h$ dążą wtedy do zera. Właśnie po to w poprzedniej lekcji ćwiczyliśmy usuwanie symbolu $\left[\frac{0}{0}\right]$! Sprawdźmy algebraicznie, że prędkość chwilowa naszego pociągu w chwili $t_0 = 1\text{ s}$ rzeczywiście wynosi dokładnie $4\text{ m/s}$.

```derivation
title: 'Przykład 1: Prędkość chwilowa pociągu obliczona z definicji pochodnej'
intro: 'Dla funkcji drogi $s(t) = 2t^2$ obliczymy z definicji pochodną $s''(1)$, czyli prędkość chwilową pociągu w chwili $t_0 = 1\text{ s}$.'
steps:
  - label: Krok 1 – Zapisanie definicji pochodnej w punkcie 1
    text: 'Korzystamy z definicji pochodnej $s''(1) = \lim_{h \to 0} \frac{s(1 + h) - s(1)}{h}$ i wstawiamy wzór $s(t) = 2t^2$.'
    eq: 's''(1) = \lim_{h \to 0} \frac{2(1 + h)^2 - 2 \cdot 1^2}{h}'
    op: 'Rozwijamy kwadrat sumy $(1 + h)^2 = 1 + 2h + h^2$ w liczniku'
    why: 'Bezpośrednie podstawienie $h = 0$ daje symbol nieoznaczony $\left[\frac{0}{0}\right]$, więc musimy uprościć licznik, aby wyodrębnić i skrócić czynnik $h$.'
  - label: Krok 2 – Redukcja wyrazów stałych w liczniku
    eq: 's''(1) = \lim_{h \to 0} \frac{2(1 + 2h + h^2) - 2}{h}'
    op: 'Wymnażamy nawias przez $2$ i odejmujemy liczbę $2$'
    why: 'Składniki niezależne od $h$ ($2$ oraz $-2$) zniosą się, dzięki czemu każdy pozostały wyraz w liczniku będzie zawierał czynnik $h$.'
  - eq: 's''(1) = \lim_{h \to 0} \frac{4h + 2h^2}{h}'
    op: 'Wyłączamy czynnik $h$ przed nawias w liczniku i skracamy go z mianownikiem $h$'
    why: 'W granicy przy $h \to 0$ przyrost $h$ jest bliski zeru, ale różny od zera ($h \neq 0$), więc skrócenie przez $h$ jest całkowicie legalne.'
  - label: Krok 3 – Przejście do granicy
    eq: 's''(1) = \lim_{h \to 0} (4 + 2h)'
    op: 'Podstawiamy $h = 0$ na mocy arytmetyki granic'
    why: 'Wyrażenie $4 + 2h$ jest już prostą funkcją liniową bez dzielenia przez $h$.'
  - eq: 's''(1) = 4 + 2 \cdot 0 = 4'
    note: 'Wynik $4\text{ m/s}$ dokładnie potwierdza nasze wcześniejsze przybliżenie z tabeli ($4{,}002\text{ m/s}$).'
result: 'Pochodna drogi w chwili $t_0 = 1\text{ s}$ wynosi $s''(1) = 4$, co oznacza, że prędkość chwilowa pociągu dokładnie po upływie jednej sekundy ruchu (w chwili $t_0 = 1\text{ s}$) wynosi $4\text{ m/s}$.'
```

## Interpretacja geometryczna: od siecznej do stycznej

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Sieczna obraca się w styczną
caption: 'Parabola z Przykładu 2 i punkt P = (2, 3). Przeciągnij punkt Q do punktu P – z prawej albo z lewej strony. Jednostki na obu osiach są równe.'
height: 460
markers: false
params: { tryb: sieczna, f: parabola }
controls:
  - { id: h, label: 'h – przyrost argumentu', type: slider, min: -2, max: 2, step: 0.01, value: 2 }
  - { id: styczna, label: Pokaż styczną, type: toggle, value: false }
  - { id: kat, label: Pokaż kąt nachylenia stycznej, type: toggle, value: false }
steps:
  - title: Dwa punkty wykresu
    text: 'Punkt $P = (2, 3)$ stoi w miejscu, punkt $Q = (4, 7)$ leży o $h = 2$ dalej. Sieczna $PQ$ ma nachylenie $\frac{7 - 3}{2} = 2$ – to iloraz różnicowy.'
    state: { h: 2, styczna: false, kat: false }
  - title: Q zjeżdża po wykresie
    text: 'Dla $h = 1$ punkt $Q$ to $(3;\ 4{,}5)$, a nachylenie siecznej spada do $1{,}5$. Sieczna obraca się wokół $P$.'
    focus: sieczna
    state: { h: 1, styczna: false, kat: false }
  - title: Coraz bliżej
    text: 'Dla $h = 0{,}2$ nachylenie to $1{,}1$. Po skróceniu $h$ iloraz ma tu postać $1 + \frac{1}{2}h$.'
    state: { h: 0.2, styczna: false, kat: false }
  - title: Z lewej strony
    text: 'Dla $h = -1$ punkt $Q$ leży przed $P$, a nachylenie to $0{,}5$. Gdy $Q$ wraca do $P$, nachylenie rośnie.'
    state: { h: -1, styczna: false, kat: false }
  - title: Położenie graniczne
    text: 'Gdy $h \to 0$, nachylenia z obu stron zmierzają do $1$. Prosta o tym nachyleniu przechodząca przez $P$ to styczna: $f''(2) = 1$.'
    state: { h: 0, styczna: true, kat: false }
  - title: Kąt nachylenia
    text: 'Nachylenie stycznej to tangens kąta, jaki tworzy ona z osią $Ox$: $\operatorname{tg}\alpha = 1$, więc $\alpha = 45^\circ$.'
    state: { h: 0, styczna: true, kat: true }
parts:
  - id: wykres
    name: 'Wykres funkcji $f$'
    text: 'Parabola $f(x) = \frac{1}{2}x^2 - x + 3$.'
  - id: punkt-p
    name: 'Punkt $P = (x_0, f(x_0))$'
    text: 'Punkt, w którym liczymy pochodną. Nie rusza się.'
  - id: punkt-q
    name: 'Punkt $Q = (x_0 + h, f(x_0 + h))$'
    text: 'Sąsiad punktu $P$. Przeciągnij go albo użyj suwaka $h$.'
  - id: sieczna
    name: Sieczna
    text: 'Prosta przez $P$ i $Q$. Jej współczynnik kierunkowy to iloraz różnicowy.'
  - id: trojkat
    name: Trójkąt przyrostów
    text: 'Poziomo $h$, pionowo $f(x_0 + h) - f(x_0)$.'
  - id: styczna
    name: Styczna
    text: 'Położenie graniczne siecznej. Jej współczynnik kierunkowy to $f''(x_0) = \operatorname{tg}\alpha$.'
  - id: odczyt
    name: Rachunek
    text: 'Iloraz różnicowy dla bieżącego $h$, a po włączeniu stycznej – wartość pochodnej i kąt.'
```

Spójrzmy teraz na dokładnie ten sam ułamek $\frac{f(x_0 + h) - f(x_0)}{h}$ oczami geometrii. Na wykresie funkcji $f$ zaznaczamy dwa punkty: nieruchomy punkt $P = (x_0,\; f(x_0))$ oraz sąsiedni punkt $Q = (x_0 + h,\; f(x_0 + h))$. Prosta przechodząca przez punkty $P$ i $Q$ przecina wykres funkcji w co najmniej dwóch punktach $P$ i $Q$ i nazywa się **sieczną**.

Jaki jest współczynnik kierunkowy tej siecznej $PQ$? Ze wzoru na współczynnik kierunkowy prostej przechodzącej przez dwa punkty otrzymujemy:

$$
a_{PQ} = \frac{f(x_0 + h) - f(x_0)}{(x_0 + h) - x_0} = \frac{f(x_0 + h) - f(x_0)}{h}
$$

To **dokładnie ten sam iloraz różnicowy**, który przed chwilą opisywał średnią prędkość! Zobaczmy w czterech krokach, co dzieje się z prostą sieczną $PQ$, gdy przyrost $h$ maleje do zera.

```steps
title: Jak sieczna zamienia się w styczną?
steps:
  - title: Wybieramy punkt startowy i sąsiada
    text: 'Na wykresie funkcji $f$ ustalamy punkt $P = (x_0,\; f(x_0))$ oraz drugi punkt $Q = (x_0 + h,\; f(x_0 + h))$ odsunięty poziomo o $h$.'
  - title: Prowadzimy prostą sieczną przez P i Q
    text: 'Współczynnik kierunkowy siecznej $PQ$ jest równy ilorazowi różnicowemu $a_{PQ} = \frac{f(x_0 + h) - f(x_0)}{h}$.'
  - title: Zbliżamy punkt Q do punktu P wzdłuż wykresu
    text: 'Gdy zmniejszamy przyrost $h$ do zera ($h \to 0$), punkt $Q$ ślizga się po wykresie coraz bliżej punktu $P$, a sieczna obraca się wokół punktu $P$.'
  - title: Otrzymujemy położenie graniczne – styczną
    text: 'Graniczne położenie siecznej to **prosta styczna** do wykresu funkcji $f$ w punkcie $P$. Jej współczynnik kierunkowy jest równy pochodnej: $a_{\text{stycznej}} = f''(x_0) = \operatorname{tg} \alpha$.'
done: Rozumiem geometryczny sens pochodnej!
```

Znak pochodnej $f'(x_0)$ natychmiast przekłada się na kształt wykresu w punkcie $x_0$:
- jeśli $f'(x_0) > 0$, to $\operatorname{tg} \alpha > 0$, więc styczna jest nachylona pod kątem ostrym $\alpha \in (0^\circ,\; 90^\circ)$ i wykres wznosi się w prawo,
- jeśli $f'(x_0) < 0$, to $\operatorname{tg} \alpha < 0$, więc styczna jest nachylona pod kątem rozwartym $\alpha \in (90^\circ,\; 180^\circ)$ i wykres opada w prawo,
- jeśli $f'(x_0) = 0$, to $\operatorname{tg} \alpha = 0$, więc styczna jest **pozioma** (równoległa do osi $Ox$, $\alpha = 0^\circ$) – tak dzieje się na przykład w wierzchołku paraboli!

```callout
kind: zapamietaj
title: Dwie interpretacje jednej liczby – podsumowanie
text: |
  Liczba $f'(x_0)$ ma dwa równoważne oblicza, które warto zawsze łączyć w myślach:
  - **Interpretacja fizyczna:** jeśli funkcja $s(t)$ opisuje drogę w czasie $t$, to pochodna $s'(t_0)$ jest **prędkością chwilową** $v(t_0)$ w chwili $t_0$ (a pochodna prędkości $v'(t_0)$ jest **przyspieszeniem chwilowym** $a(t_0)$). Ogólniej, dla dowolnej wielkości $y = f(x)$ pochodna $f'(x_0)$ mierzy **chwilową szybkość zmiany** wielkości $y$ względem wielkości $x$.
  - **Interpretacja geometryczna:** pochodna $f'(x_0)$ jest **współczynnikiem kierunkowym prostej stycznej** do wykresu funkcji $f$ w punkcie $P = (x_0,\; f(x_0))$, czyli zachodzi równość $a_{\text{stycznej}} = f'(x_0) = \operatorname{tg} \alpha$, gdzie $\alpha \in [0^\circ,\; 180^\circ) \setminus \{90^\circ\}$ oznacza kąt nachylenia tej stycznej do dodatniej półosi $Ox$.
```

Sprawdźmy interpretację geometryczną w praktyce – wyznaczymy kąt nachylenia stycznej do paraboli w wybranym punkcie.

```derivation
title: 'Przykład 2: Nachylenie i kąt stycznej do paraboli'
intro: 'Wyznaczymy z definicji pochodną funkcji $f(x) = \frac{1}{2}x^2 - x + 3$ w punkcie $x_0 = 2$ oraz obliczymy kąt $\alpha$ nachylenia stycznej do wykresu funkcji $f$ w punkcie $(2,\; f(2))$ do osi $Ox$.'
steps:
  - label: Krok 1 – Obliczenie wartości funkcji w punkcie 2 i w punkcie 2 + h
    text: 'Najpierw wyznaczamy wartość $f(2)$ oraz wyrażenie $f(2 + h)$, aby podstawić je do ilorazu różnicowego.'
    eq: 'f(2) = \frac{1}{2} \cdot 2^2 - 2 + 3 = 3'
    op: 'Wyznaczamy $f(2 + h)$, zastępując każde $x$ wyrażeniem $(2 + h)$'
    why: 'Osobne rozpisanie $f(2 + h)$ chroni przed błędami znaków przy odejmowaniu w liczniku ilorazu różnicowego.'
  - eq: 'f(2 + h) = \frac{1}{2}(2 + h)^2 - (2 + h) + 3'
    op: 'Rozwijamy kwadrat $(2 + h)^2 = 4 + 4h + h^2$ i redukujemy wyrazy podobne'
    why: 'Uporządkowanie wyrażeń według potęg $h$ natychmiast pokaże wyraz wolny równy $3$, który zredukuje się z $f(2)$.'
  - eq: 'f(2 + h) = 2 + 2h + \frac{1}{2}h^2 - 2 - h + 3 = 3 + h + \frac{1}{2}h^2'
    op: 'Podstawiamy $f(2 + h)$ i $f(2)$ do definicji pochodnej $f''(2)$'
    why: 'Z definicji współczynnik kierunkowy stycznej w punkcie $x_0 = 2$ jest granicą ilorazu różnicowego przy $h \to 0$.'
  - label: Krok 2 – Obliczenie granicy ilorazu różnicowego
    eq: 'f''(2) = \lim_{h \to 0} \frac{\left(3 + h + \frac{1}{2}h^2\right) - 3}{h}'
    op: 'Redukujemy wyrazy przeciwne $3$ i $-3$ w liczniku'
    why: 'Składnik stały znika, więc w każdym pozostałym wyrazie licznika występuje czynnik $h$.'
  - eq: 'f''(2) = \lim_{h \to 0} \frac{h + \frac{1}{2}h^2}{h}'
    op: 'Wyłączamy czynnik $h$ przed nawias w liczniku i skracamy go z mianownikiem $h$ (dla $h \neq 0$)'
    why: 'Skrócenie niezerowego przyrostu $h$ usuwa symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
  - eq: 'f''(2) = \lim_{h \to 0} \left(1 + \frac{1}{2}h\right)'
    op: 'Podstawiamy $h = 0$ na mocy arytmetyki granic'
    why: 'Wyrażenie $1 + \frac{1}{2}h$ jest funkcją liniową bez dzielenia przez $h$, więc jego granicę wyznaczamy przez podstawienie.'
  - eq: 'f''(2) = 1'
    op: 'Korzystamy z interpretacji geometrycznej pochodnej: $\operatorname{tg} \alpha = f''(2)$'
    why: 'Kąt nachylenia stycznej do dodatniej półosi $Ox$ spełnia równanie $\operatorname{tg} \alpha = a_{\text{stycznej}} = f''(2)$ dla $\alpha \in [0^\circ,\; 180^\circ) \setminus \{90^\circ\}$.'
  - label: Krok 3 – Wyznaczenie kąta nachylenia stycznej
    eq: '\operatorname{tg} \alpha = 1'
    op: 'Odczytujemy kąt $\alpha \in [0^\circ,\; 180^\circ)$ o tangensie równym $1$'
    why: 'W przedziale $[0^\circ,\; 180^\circ)$ jedynym kątem spełniającym równanie $\operatorname{tg} \alpha = 1$ jest kąt ostry $45^\circ$.'
  - eq: '\alpha = 45^\circ'
    note: 'Współczynnik kierunkowy stycznej wynosi $1$, więc styczna w punkcie $(2,\; 3)$ wznosi się dokładnie pod kątem $45^\circ$.'
result: 'Pochodna funkcji $f$ w punkcie $x_0 = 2$ wynosi $f''(2) = 1$, więc styczna do paraboli w punkcie $(2,\; 3)$ tworzy z dodatnią półosią $Ox$ kąt $\alpha = 45^\circ$.'
```

## Pochodna jako nowa funkcja i kiedy pochodna nie istnieje?

W dwóch pierwszych przykładach liczyliśmy pochodną w jednym, konkretnym punkcie. Możemy jednak pozostawić symbol $x$ jako zmienną i obliczyć z definicji **wzór ogólny na funkcję pochodną** $f'(x)$ – jeden wzór, który od razu poda nachylenie stycznej w dowolnym punkcie dziedziny!

```recap
title: Przypomnienie – wzory skróconego mnożenia i własności paraboli
prompt: Otwórz kartę, aby połączyć przekształcenia algebraiczne z kształtem znanych wykresów.
tabs:
  - label: Wzory skróconego mnożenia 2. stopnia
    text: 'Rozwinięcie $(x + h)^2 = x^2 + 2xh + h^2$ oraz różnica kwadratów $(A - B)(A + B) = A^2 - B^2$ to dwa najważniejsze narzędzia do skracania przyrostu $h$ w ilorazie różnicowym.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Własności funkcji kwadratowej
    text: 'Parabola $y = ax^2 + bx + c$ ma wierzchołek o pierwszej współrzędnej $p = -\frac{b}{2a}$. W wierzchołku funkcja zmienia kierunek z rosnącego na malejący (lub odwrotnie), więc styczna jest tam idealnie pozioma.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Wróć do własności funkcji kwadratowej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Znajomość wykresów hiperboli i paraboli pozwala natychmiast sprawdzić znak obliczonej pochodnej: tam, gdzie wykres opada, pochodna musi wyjść ujemna, a w wierzchołku paraboli musi wyjść dokładnie zero!'
```

Wyprowadźmy teraz z definicji wzór na pochodną funkcji $f(x) = \frac{1}{x}$ dla każdego $x \neq 0$.

```derivation
title: 'Przykład 3: Wyprowadzenie z definicji wzoru na pochodną funkcji 1/x'
intro: 'Wyznaczymy z definicji funkcję pochodną $f''(x)$ dla funkcji $f(x) = \frac{1}{x}$ przy założeniu $x \neq 0$.'
steps:
  - label: Krok 1 – Utworzenie granicy ilorazu różnicowego
    text: 'Podstawiamy $f(x + h) = \frac{1}{x + h}$ oraz $f(x) = \frac{1}{x}$ do definicji pochodnej (dla dostatecznie małego $h \neq 0$ zachodzi $x + h \neq 0$).'
    eq: 'f''(x) = \lim_{h \to 0} \frac{\frac{1}{x + h} - \frac{1}{x}}{h}'
    op: 'Sprowadzamy dwa ułamki w liczniku do wspólnego mianownika $x(x + h)$'
    why: 'Połączenie różnicy ułamków w jeden ułamek pozwoli odjąć $x$ od $x$ i odsłoni czynnik $h$ do skrócenia.'
  - label: Krok 2 – Sprowadzenie licznika do wspólnego mianownika
    eq: 'f''(x) = \lim_{h \to 0} \frac{\frac{x - (x + h)}{x(x + h)}}{h}'
    op: 'Opuszczamy nawias w liczniku (pamiętając o zmianie znaku przed $h$) i zapisujemy dzielenie przez $h$ jako mnożenie mianownika przez $h$'
    why: 'Zapis piętrowego ułamka jako jednego ułamka zwykłego ułatwia bezpieczne skrócenie przyrostu $h$.'
  - eq: 'f''(x) = \lim_{h \to 0} \frac{-h}{h \cdot x(x + h)}'
    op: 'Skracamy czynnik $h$ w liczniku i mianowniku (ponieważ $h \neq 0$)'
    why: 'Skrócenie $h$ usuwa symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
  - label: Krok 3 – Przejście do granicy przy h dążącym do zera
    eq: 'f''(x) = \lim_{h \to 0} \frac{-1}{x(x + h)}'
    op: 'Podstawiamy $h = 0$, korzystając z arytmetyki granic'
    why: 'Dla ustalonego $x \neq 0$ mianownik $x(x + h)$ dąży do $x^2 \neq 0$, więc możemy bezpośrednio wyznaczyć granicę.'
  - eq: 'f''(x) = -\frac{1}{x^2}'
    note: 'Zauważ zgodność z wykresem: dla każdego $x \neq 0$ liczba $-\frac{1}{x^2}$ jest ujemna, ponieważ obie gałęzie hiperboli $y = \frac{1}{x}$ stale opadają w dół!'
result: 'Pochodną funkcji $f(x) = \frac{1}{x}$ dla każdego $x \neq 0$ jest funkcja $f''(x) = -\frac{1}{x^2}$.'
```

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Ostre załamanie – sieczna przeskakuje
caption: 'Wykres g(x) = |x| i punkt P = (0, 0). Przeciągnij punkt Q z prawego ramienia na lewe i obserwuj nachylenie siecznej.'
height: 440
markers: false
params: { tryb: sieczna, f: modul }
controls:
  - { id: h, label: 'h – przyrost argumentu', type: slider, min: -2, max: 2, step: 0.01, value: 1.5 }
  - { id: styczna, label: 'Sprawdź, czy istnieje styczna', type: toggle, value: false }
steps:
  - title: Wykres bez przerw
    text: 'Wykres $g(x) = \lvert x \rvert$ jest nieprzerwany, ale w zerze ma ostry wierzchołek. Sieczna przez $P = (0, 0)$ i punkt $Q$ po prawej stronie ma nachylenie $1$.'
    state: { h: 1.5, styczna: false }
  - title: Zbliżamy Q z prawej
    text: 'Nachylenie cały czas wynosi $1$ – sieczna leży na prawym ramieniu wykresu.'
    state: { h: 0.1, styczna: false }
  - title: Przeskok na lewą stronę
    text: 'Dla $h = -0{,}1$ nachylenie to od razu $-1$. Sieczna nie obróciła się płynnie – przeskoczyła na drugie ramię.'
    state: { h: -0.1, styczna: false }
  - title: Dwa różne nachylenia
    text: 'Z prawej iloraz różnicowy zmierza do $1$, z lewej do $-1$. Nie ma jednej prostej, do której zbliżałyby się sieczne z obu stron, więc pochodna w zerze nie istnieje.'
    state: { h: 0, styczna: true }
parts:
  - id: wykres
    name: 'Wykres $g(x) = \lvert x \rvert$'
    text: 'Dwie półproste o nachyleniach $-1$ i $1$, spotykające się w zerze.'
  - id: punkt-p
    name: 'Punkt $P = (0, 0)$'
    text: 'Wierzchołek – punkt, w którym badamy pochodną.'
  - id: punkt-q
    name: 'Punkt $Q$'
    text: 'Leży na prawym ramieniu dla $h > 0$ i na lewym dla $h < 0$.'
  - id: sieczna
    name: Sieczna
    text: 'Dla $h > 0$ pokrywa się z prawym ramieniem, dla $h < 0$ – z lewym.'
  - id: odczyt
    name: Rachunek
    text: 'Iloraz różnicowy $\frac{\lvert h \rvert}{h}$: zawsze $1$ albo $-1$.'
```

Czy każda funkcja o nieprzerwanym wykresie ma pochodną w każdym punkcie? **Nie!** Rozważ funkcję $g(x) = \lvert x \rvert$ w punkcie $x_0 = 0$. Jej wykres składa się z dwóch półprostych spotykających się w początku układu współrzędnych w ostrym wierzchołku (przypominającym literę V). Ponieważ $g(0 + h) - g(0) = \lvert h \rvert - 0 = \lvert h \rvert$, obliczmy osobno granice jednostronne ilorazu różnicowego $\frac{\lvert h \rvert}{h}$ w punkcie $x_0 = 0$:
- dla argumentów po prawej stronie ($h \to 0^+$, czyli $h > 0$) zachodzi $\lvert h \rvert = h$, więc iloraz różnicowy upraszcza się do ułamka $\frac{h}{h} = 1$, skąd granica prawostronna wynosi $1$,
- dla argumentów po lewej stronie ($h \to 0^-$, czyli $h < 0$) zachodzi $\lvert h \rvert = -h$, więc iloraz różnicowy upraszcza się do ułamka $\frac{-h}{h} = -1$, skąd granica lewostronna wynosi $-1$.

Granice jednostronne ilorazu różnicowego są różne ($-1 \neq 1$), więc granica obustronna nie istnieje – funkcja $g(x) = \lvert x \rvert$ **nie ma pochodnej w punkcie $x_0 = 0$**. Geometrycznie widać powód jak na dłoni: z lewej strony wykres ma stałe nachylenie $-1$, z prawej stałe nachylenie $+1$, więc w ostrym „załamaniu” w punkcie $(0,\; 0)$ nie da się jednoznacznie położyć jednej stycznej.

```callout
kind: uwaga
title: Gdzie funkcja nie ma pochodnej?
text: |
  Pochodna funkcji $f$ w punkcie $x_0$ **nie istnieje**, jeśli w tym punkcie wykres:
  - ma przerwę (dziurę, skok albo pionową asymptotę – funkcja nie jest ciągła w $x_0$),
  - jest ciągły, lecz ma **ostre załamanie** (jak $y = \lvert x \rvert$ w punkcie $x_0 = 0$), gdzie nachylenie z lewej strony różni się od nachylenia z prawej strony,
  - ma **styczną pionową** (wówczas granica ilorazu różnicowego jest niewłaściwa ($+\infty$ lub $-\infty$), jak w funkcji $y = \sqrt[3]{x}$ w punkcie $x_0 = 0$, gdzie iloraz $\frac{\sqrt[3]{h}}{h} = \frac{1}{\sqrt[3]{h^2}}$ dąży do $+\infty$).
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Prędkość chwilowa i prędkość średnia w ruchu przyspieszonym'
prompt: 'Ciało porusza się po linii prostej, a przebyta przez nie droga (w metrach) po czasie $t \ge 0$ (w sekundach) wyraża się wzorem $s(t) = 3t^2 + 4t$. Oblicz z definicji pochodnej prędkość chwilową ciała w chwili $t_0 = 2\text{ s}$ oraz porównaj ten wynik z prędkością średnią na przedziale czasu $[2;\; 4]$.'
hint: 'Prędkość chwilowa to $v(2) = s''(2) = \lim_{h \to 0} \frac{s(2 + h) - s(2)}{h}$, a prędkość średnia na przedziale $[2;\; 4]$ to po prostu iloraz różnicowy $\frac{s(4) - s(2)}{4 - 2}$.'
steps:
  - label: Krok 1 – Obliczenie wartości s(2) oraz s(2 + h)
    text: 'Wyznaczamy najpierw drogę przebytą w chwili $t = 2\text{ s}$ oraz w chwili $t = 2 + h$.'
    eq: 's(2) = 3 \cdot 2^2 + 4 \cdot 2 = 20'
    op: 'Rozpisujemy wyrażenie $s(2 + h) = 3(2 + h)^2 + 4(2 + h)$'
    why: 'Rozwinięcie kwadratu i redukcja wyrazów podobnych przygotują licznik ilorazu różnicowego do skrócenia przez $h$.'
  - eq: 's(2 + h) = 3(4 + 4h + h^2) + 8 + 4h = 20 + 16h + 3h^2'
    op: 'Wstawiamy $s(2 + h)$ i $s(2)$ do definicji pochodnej $s''(2)$'
    why: 'Prędkość chwilowa w chwili $t_0 = 2\text{ s}$ jest równa pochodnej funkcji drogi w tym punkcie.'
  - label: Krok 2 – Wyznaczenie prędkości chwilowej v(2)
    eq: 'v(2) = \lim_{h \to 0} \frac{(20 + 16h + 3h^2) - 20}{h}'
    op: 'Redukujemy wyraz stały $20$ w liczniku'
    why: 'Po odjęciu $20$ każdy pozostały składnik licznika zawiera czynnik $h$.'
  - eq: 'v(2) = \lim_{h \to 0} \frac{16h + 3h^2}{h}'
    op: 'Wyłączamy $h$ w liczniku i skracamy z mianownikiem ($h \neq 0$)'
    why: 'Skrócenie czynnika $h$ usuwa symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
  - eq: 'v(2) = \lim_{h \to 0} (16 + 3h)'
    op: 'Podstawiamy $h = 0$ na mocy arytmetyki granic'
    why: 'Wyrażenie $16 + 3h$ jest funkcją liniową bez dzielenia przez $h$, więc granicę wyznaczamy przez podstawienie.'
  - eq: 'v(2) = 16'
    op: 'Obliczamy teraz prędkość średnią na przedziale $[2;\; 4]$ ze wzoru $\frac{s(4) - s(2)}{4 - 2}$'
    why: 'Chcemy porównać prędkość na samym początku przedziału z prędkością średnią na całym dwusekundowym odcinku.'
  - label: Krok 3 – Prędkość średnia i porównanie wyników
    eq: 's(4) = 3 \cdot 4^2 + 4 \cdot 4 = 64'
    op: 'Dzielimy przyrost drogi $s(4) - s(2)$ przez przyrost czasu $4 - 2$'
    why: 'Iloraz przyrostu drogi do przyrostu czasu definiuje prędkość średnią na tym przedziale.'
  - eq: 'v_{\text{śr}} = \frac{64 - 20}{4 - 2}'
    op: 'Wykonujemy odejmowanie i końcowe dzielenie'
    why: 'Otrzymujemy dokładną wartość prędkości średniej w metrach na sekundę.'
  - eq: 'v_{\text{śr}} = \frac{44}{2} = 22'
    note: 'Ciało cały czas przyspiesza, dlatego średnia prędkość w przedziale od $2\text{ s}$ do $4\text{ s}$ ($22\text{ m/s}$) jest wyraźnie większa od prędkości chwilowej na początku tego przedziału ($16\text{ m/s}$).'
result: 'Prędkość chwilowa w chwili $t_0 = 2\text{ s}$ wynosi $16\text{ m/s}$, a prędkość średnia na przedziale $[2;\; 4]$ wynosi $22\text{ m/s}$ (jest o $6\text{ m/s}$ większa).'
```

```reveal
title: 'Zadanie 2: Styczna pozioma w wierzchołku paraboli'
prompt: 'Oblicz z definicji pochodną funkcji $f(x) = -x^2 + 6x - 5$ w punkcie $x_0 = 3$, podaj kąt nachylenia stycznej do osi $Ox$ i wyjaśnij, jaką szczególną rolę pełni punkt $(3,\; f(3))$ na wykresie tej paraboli.'
hint: 'Oblicz $f(3)$ oraz $f(3 + h)$, uważając na znak minus przed kwadratem $-(3 + h)^2$. Następnie sprawdź współrzędne wierzchołka paraboli.'
steps:
  - label: Krok 1 – Wyznaczenie f(3) oraz f(3 + h)
    text: 'Obliczamy wartość funkcji w punkcie $x_0 = 3$ oraz w punkcie przesuniętym o $h$.'
    eq: 'f(3) = -3^2 + 6 \cdot 3 - 5 = 4'
    op: 'Obliczamy $f(3 + h) = -(3 + h)^2 + 6(3 + h) - 5$'
    why: 'Zwracamy uwagę, że minus stoi przed całym kwadratem $(3 + h)^2$, więc zmieni znak wszystkich trzech składników po rozwinięciu.'
  - eq: 'f(3 + h) = -(9 + 6h + h^2) + 18 + 6h - 5 = 4 - h^2'
    op: 'Wstawiamy $f(3 + h)$ oraz $f(3)$ do definicji pochodnej $f''(3)$'
    why: 'Zauważ, że wyrazy liniowe $-6h$ i $+6h$ już się zniosły, więc w liczniku zostanie wyłącznie $-h^2$.'
  - label: Krok 2 – Obliczenie granicy ilorazu różnicowego
    eq: 'f''(3) = \lim_{h \to 0} \frac{(4 - h^2) - 4}{h}'
    op: 'Redukujemy wyrazy przeciwne $4$ i $-4$ w liczniku'
    why: 'Po odjęciu $4$ w liczniku pozostaje wyłącznie jednomian $-h^2$.'
  - eq: 'f''(3) = \lim_{h \to 0} \frac{-h^2}{h}'
    op: 'Skracamy $h$ w liczniku i mianowniku (ponieważ $h \neq 0$)'
    why: 'Skrócenie przez niezerowy przyrost $h$ usuwa symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
  - eq: 'f''(3) = \lim_{h \to 0} (-h)'
    op: 'Podstawiamy $h = 0$ na mocy arytmetyki granic'
    why: 'Wyrażenie $-h$ jest funkcją liniową bez dzielenia przez $h$, więc przy $h \to 0$ dąży do $0$.'
  - eq: 'f''(3) = 0'
    op: 'Zapisujemy warunek na kąt nachylenia stycznej $\operatorname{tg} \alpha = f''(3)$'
    why: 'Współczynnik kierunkowy stycznej jest równy pochodnej funkcji w punkcie styczności.'
  - label: Krok 3 – Interpretacja geometryczna wyniku
    eq: '\operatorname{tg} \alpha = 0'
    op: 'Odczytujemy kąt nachylenia stycznej $\alpha \in [0^\circ,\; 180^\circ) \setminus \{90^\circ\}$'
    why: 'Jedynym kątem w tym przedziale o tangensie równym $0$ jest kąt $0^\circ$, co oznacza prostą poziomą (równoległą do osi $Ox$).'
  - eq: '\alpha = 0^\circ'
    note: 'Pierwsza współrzędna wierzchołka paraboli wynosi $p = -\frac{b}{2a} = 3$, więc punkt $(3,\; 4)$ jest najwyższym punktem (wierzchołkiem) tej paraboli!'
result: 'Zachodzi $f''(3) = 0$, więc styczna w punkcie $(3,\; 4)$ jest pozioma ($\alpha = 0^\circ$), a sam punkt $(3,\; 4)$ to wierzchołek paraboli.'
```

```reveal
title: 'Zadanie 3: Pochodna funkcji pierwiastkowej w punkcie obliczona z definicji'
prompt: 'Oblicz z definicji pochodną funkcji $f(x) = \sqrt{x}$ w punkcie $x_0 = 9$.'
hint: 'W liczniku ilorazu różnicowego pojawi się różnica $\sqrt{9 + h} - 3$. Zastosuj metodę sprzężenia poznaną w poprzedniej lekcji: pomnóż licznik i mianownik przez $\sqrt{9 + h} + 3$.'
steps:
  - label: Krok 1 – Zapisanie definicji pochodnej w punkcie 9
    text: 'Dla funkcji $f(x) = \sqrt{x}$ mamy $f(9) = \sqrt{9} = 3$ oraz $f(9 + h) = \sqrt{9 + h}$ (dla $h > -9$).'
    eq: 'f''(9) = \lim_{h \to 0} \frac{\sqrt{9 + h} - 3}{h}'
    op: 'Rozszerzamy ułamek przez wyrażenie sprzężone do licznika, czyli $\sqrt{9 + h} + 3$'
    why: 'Dla $h$ bliskiego zeru suma $\sqrt{9 + h} + 3$ jest dodatnia (bliska $6$), a w liczniku wzór $(A - B)(A + B) = A^2 - B^2$ usunie znak pierwiastka.'
  - label: Krok 2 – Usunięcie pierwiastka z licznika
    eq: 'f''(9) = \lim_{h \to 0} \frac{(\sqrt{9 + h} - 3)(\sqrt{9 + h} + 3)}{h(\sqrt{9 + h} + 3)}'
    op: 'Stosujemy w liczniku wzór na różnicę kwadratów $(A - B)(A + B) = A^2 - B^2$'
    why: 'Zostawiamy mianownik w postaci iloczynowej, ponieważ po uproszczeniu licznika czynnik $h$ skróci się od razu.'
  - eq: 'f''(9) = \lim_{h \to 0} \frac{(9 + h) - 9}{h(\sqrt{9 + h} + 3)} = \lim_{h \to 0} \frac{h}{h(\sqrt{9 + h} + 3)}'
    op: 'Skracamy niezerowy czynnik $h$ w liczniku i mianowniku'
    why: 'W granicy przy $h \to 0$ przyjmujemy $h \neq 0$, a skrócenie $h$ likwiduje symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
  - label: Krok 3 – Przejście do granicy
    eq: 'f''(9) = \lim_{h \to 0} \frac{1}{\sqrt{9 + h} + 3}'
    op: 'Podstawiamy $h = 0$ na mocy arytmetyki granic'
    why: 'Mianownik dąży do $\sqrt{9} + 3 = 6 \neq 0$, więc otrzymujemy skończoną wartość pochodnej.'
  - eq: 'f''(9) = \frac{1}{\sqrt{9} + 3} = \frac{1}{6}'
    note: 'Zauważ, że $\frac{1}{6} = \frac{1}{2\sqrt{9}}$ – w następnej lekcji poznamy regułę, która da ten wynik w dwie sekundy!'
result: 'Pochodna funkcji $f(x) = \sqrt{x}$ w punkcie $x_0 = 9$ wynosi $f''(9) = \frac{1}{6}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Prosta styczna do wykresu funkcji $f$ w punkcie $(2,\; 5)$ tworzy z dodatnią półosią $Ox$ kąt $\alpha = 135^\circ$. Ile wynosi pochodna $f''(2)$?'
    options:
      - text: '$1$'
        feedback: 'Liczba $1$ to $\operatorname{tg} 45^\circ$. Kąt $135^\circ$ jest kątem rozwartym (prosta opada w prawo), więc jego tangens jest ujemny!'
      - text: '$-\frac{\sqrt{2}}{2}$'
        feedback: 'Liczba $-\frac{\sqrt{2}}{2}$ to $\cos 135^\circ$. Współczynnik kierunkowy stycznej jest równy **tangensowi**, a nie cosinusowi kąta nachylenia.'
      - text: '$-1$'
        correct: true
      - text: '$5$'
        feedback: 'Liczba $5$ to wartość samej funkcji $f(2)$, czyli druga współrzędna punktu styczności – nie myl wartości funkcji z jej pochodną.'
    explanation: |
      Z geometrycznej interpretacji pochodnej współczynnik kierunkowy stycznej w punkcie $x_0 = 2$ jest równy tangensowi kąta jej nachylenia do dodatniej półosi $Ox$:

      $$
      f'(2) = \operatorname{tg} 135^\circ
      $$

      Korzystając ze wzoru redukcyjnego $\operatorname{tg}(180^\circ - 45^\circ) = -\operatorname{tg} 45^\circ$, otrzymujemy:

      $$
      f'(2) = -1
      $$
  - question: 'Funkcja $s(t)$ opisuje drogę przebytą przez samochód (w metrach) po upływie $t$ sekund. Równość $s''(5) = 12$ oznacza, że:'
    options:
      - text: 'w chwili $t = 5\text{ s}$ prędkość chwilowa samochodu wynosi $12\text{ m/s}$,'
        correct: true
      - text: 'w ciągu pierwszych $5$ sekund samochód przejechał dokładnie $12$ metrów,'
        feedback: 'Drogę przebytą po $5$ sekundach opisuje wartość funkcji $s(5)$, a nie pochodna $s''(5)$!'
      - text: 'średnia prędkość samochodu w czasie pierwszych $5$ sekund wyniosła $12\text{ m/s}$,'
        feedback: 'Prędkość średnią na przedziale $[0;\; 5]$ wyraża iloraz $\frac{s(5) - s(0)}{5}$, podczas gdy pochodna $s''(5)$ opisuje prędkość w jednej konkretnej chwili $t = 5\text{ s}$.'
      - text: 'przyspieszenie samochodu w chwili $t = 5\text{ s}$ wynosi $12\text{ m/s}^2$.'
        feedback: 'Przyspieszenie chwilowe jest pochodną funkcji **prędkości** $v''(5)$, natomiast pochodna funkcji **drogi** $s''(5)$ to prędkość chwilowa.'
    explanation: |
      Pochodna funkcji drogi $s(t)$ względem czasu $t$ w punkcie $t_0$ to prędkość chwilowa ciała w chwili $t_0$:

      $$
      v(5) = s'(5) = 12\text{ m/s}
      $$
  - question: 'O funkcji $f$ wiadomo, że zachodzi równość $\lim_{h \to 0} \frac{f(4 + h) - f(4)}{h} = -3$. Który wniosek na pewno wynika z tej informacji?'
    options:
      - text: 'Wartość funkcji w punkcie $x = 4$ wynosi $f(4) = -3$.'
        feedback: 'Podana granica definiuje pochodną $f''(4)$, nie podaje natomiast samej wartości $f(4)$ – wykres można przesunąć w pionie o dowolną stałą bez zmiany tej granicy.'
      - text: 'Prosta styczna do wykresu funkcji $f$ w punkcie $(4,\; f(4))$ jest nachylona do osi $Ox$ pod kątem ostrym.'
        feedback: 'Skoro $f''(4) = -3 < 0$, to $\operatorname{tg} \alpha < 0$, co oznacza kąt **rozwarty** (styczna opada w prawo), a nie ostry.'
      - text: 'Funkcja $f$ ma miejsce zerowe w punkcie $x = 4$.'
        feedback: 'Z samego faktu istnienia pochodnej $f''(4) = -3$ nie wynika, ile wynosi $f(4)$.'
      - text: 'Współczynnik kierunkowy prostej stycznej do wykresu funkcji $f$ w punkcie $(4,\; f(4))$ jest równy $-3$.'
        correct: true
    explanation: |
      Granica $\lim_{h \to 0} \frac{f(4 + h) - f(4)}{h}$ to wprost definicja pochodnej $f'(4)$:

      $$
      f'(4) = -3
      $$

      Z geometrycznej interpretacji pochodnej oznacza to dokładnie tyle, że współczynnik kierunkowy prostej stycznej w punkcie $(4,\; f(4))$ wynosi $a = -3$.
  - question: 'Dlaczego funkcja $g(x) = \lvert x - 5 \rvert$ nie ma pochodnej w punkcie $x_0 = 5$?'
    options:
      - text: 'Ponieważ liczba $x_0 = 5$ nie należy do dziedziny funkcji $g$.'
        feedback: 'Funkcja $g(x) = \lvert x - 5 \rvert$ jest określona dla każdego $x \in \mathbb{R}$, a w punkcie $x_0 = 5$ przyjmuje wartość $g(5) = 0$.'
      - text: 'Ponieważ granica lewostronna ilorazu różnicowego w punkcie $x_0 = 5$ wynosi $-1$, a prawostronna wynosi $1$, więc granica obustronna nie istnieje.'
        correct: true
      - text: 'Ponieważ dla $x_0 = 5$ zachodzi $g(5) = 0$, a pochodna nie istnieje w miejscach zerowych funkcji.'
        feedback: 'Funkcja może mieć pochodną w swoim miejscu zerowym – na przykład $f(x) = x - 5$ ma w punkcie $x_0 = 5$ wartość $0$ oraz pochodną $f''(5) = 1$.'
      - text: 'Ponieważ wykres funkcji $g$ ma w punkcie $x_0 = 5$ styczną poziomą.'
        feedback: 'Styczna pozioma oznacza pochodną równą $0$ (istniejącą!), natomiast wykres $y = \lvert x - 5 \rvert$ ma w punkcie $(5,\; 0)$ ostre załamanie, w którym brak jednoznacznej stycznej.'
    explanation: |
      Dla funkcji $g(x) = \lvert x - 5 \rvert$ w punkcie $x_0 = 5$ zachodzi $g(5) = 0$, więc iloraz różnicowy dla $h \neq 0$ przyjmuje postać:

      $$
      \frac{g(5 + h) - g(5)}{h} = \frac{\lvert (5 + h) - 5 \rvert - 0}{h} = \frac{\lvert h \rvert}{h}
      $$

      Sprawdzamy osobno obie granice jednostronne tego ilorazu przy $h \to 0$:

      $$
      \lim_{h \to 0^-} \frac{\lvert h \rvert}{h} = \lim_{h \to 0^-} \frac{-h}{h} = -1
      $$

      $$
      \lim_{h \to 0^+} \frac{\lvert h \rvert}{h} = \lim_{h \to 0^+} \frac{h}{h} = 1
      $$

      Ponieważ $-1 \neq 1$, granica obustronna nie istnieje, więc pochodna $g'(5)$ nie istnieje.
```

## Podsumowanie

- **Iloraz różnicowy jako średnie tempo zmian:** wyrażenie $\frac{f(x_0 + h) - f(x_0)}{h}$ opisuje jednocześnie średnią szybkość zmiany funkcji na przedziale między $x_0$ i $x_0 + h$ oraz współczynnik kierunkowy siecznej przechodzącej przez dwa punkty wykresu.
- **Definicja pochodnej:** pochodna $f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}$ powstaje przez przejście z przyrostem $h$ do zera; dla funkcji ciągłej w punkcie $x_0$ algebraicznie wymaga usunięcia symbolu nieoznaczonego $\left[\frac{0}{0}\right]$.
- **Sens fizyczny pochodnej:** pochodna funkcji drogi $s(t)$ to prędkość chwilowa $v(t) = s'(t)$, pochodna prędkości to przyspieszenie chwilowe $a(t) = v'(t)$, a dla dowolnego zjawiska pochodna oznacza chwilową szybkość zmian.
- **Sens geometryczny pochodnej:** liczba $f'(x_0)$ jest równa współczynnikowi kierunkowemu stycznej do wykresu funkcji $f$ w punkcie $(x_0,\; f(x_0))$ oraz tangensowi kąta jej nachylenia do osi $Ox$ ($a_{\text{stycznej}} = f'(x_0) = \operatorname{tg} \alpha$).
- **Istnienie pochodnej:** pochodna nie istnieje w punktach przerwania wykresu, ostrych załamań (np. $y = \lvert x \rvert$ w $x_0 = 0$) ani pionowych stycznych – nawet jeśli funkcja jest w tym punkcie ciągła.
