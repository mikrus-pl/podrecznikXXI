---
title: "Objętość ostrosłupów: skąd we wzorze bierze się jedna trzecia?"
requirements: ["kl7-8.3.14", "kl7-8.3.9", "kl7-8.p1.1"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz geometrycznie, skąd we wzorze na objętość ostrosłupa V = ⅓ P_p · H bierze się czynnik jedna trzecia,'
  - 'obliczysz objętość ostrosłupów prawidłowych oraz rzeczywistych obiektów (piramidy Cheopsa, piramidy w Luwrze, dachów),'
  - 'zaplanujesz i wykonasz mini-projekt analizy wybranego obiektu architektonicznego za pomocą brył.'
keywords: [objętość ostrosłupa, jedna trzecia, piramida Cheopsa, piramida w Luwrze, dach czterospadowy, modelowanie architektoniczne]
---

## Eksperyment z piaskiem: dwa razy czy trzy razy?

Wyobraź sobie dwa puste, przezroczyste naczynia: graniastosłup oraz ostrosłup, które mają **identyczną podstawę** i **identyczną wysokość**. Napełniasz ostrosłup po sam brzeg drobnym piaskiem i przesypujesz do graniastosłupa. Jak sądzisz – ile takich pełnych ostrosłupów piasku trzeba przesypać, żeby napełnić graniastosłup po sam rant?

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Ile ostrosłupów piasku mieści graniastosłup?
caption: 'Oba naczynia mają **tę samą podstawę i tę samą wysokość** $H$. Ostrosłup stoi wierzchołkiem w dół, żeby dało się go napełnić. Kliknij „Przesyp ostrosłup”.'
height: 460
params: { widok: piasek, a: 6, H: 7, obrot: 20, pochyl: 16 }
controls:
  - { id: porcje, label: Przesypane ostrosłupy, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: obrot, label: Obrót, type: slider, min: -60, max: 60, step: 5, value: 20, unit: '°' }
steps:
  - title: Najpierw zgadnij
    text: 'Ostrosłup jest pełen piasku, graniastosłup pusty. Ile razy trzeba przesypać: dwa czy trzy?'
    state: { porcje: 0, obrot: 20 }
  - title: Pierwszy ostrosłup
    text: 'Piasek rozlał się płasko po dnie. Graniastosłup jest daleki od pełnego.'
    state: { porcje: 1, obrot: 20 }
  - title: Drugi ostrosłup
    text: 'Gdyby ostrosłup był połową graniastosłupa, teraz naczynie byłoby pełne. A nie jest.'
    state: { porcje: 2, obrot: 20 }
  - title: Trzeci ostrosłup
    text: 'Dopiero teraz piasek sięga po brzeg. Ostrosłup to **jedna trzecia** graniastosłupa o tej samej podstawie i wysokości.'
    state: { porcje: 3, obrot: 20 }
parts:
  - id: ostroslupy
    name: Ostrosłup – miarka
    text: 'Ma taką samą podstawę i taką samą wysokość jak graniastosłup obok. Odwrócony wierzchołkiem w dół służy za miarkę piasku.'
  - id: graniastoslup
    name: Graniastosłup
    text: 'Jego objętość to $P_p \cdot H$. Mieści dokładnie trzy takie ostrosłupy.'
  - id: piasek
    name: Piasek
    text: 'Każda porcja to objętość jednego ostrosłupa. Po każdej poziom podnosi się o jedną trzecią wysokości.'
  - id: wysokosc
    name: Wspólna wysokość H
    text: 'Pionowa wysokość – ta sama dla obu brył.'
```

Na płaszczyźnie (w 2D) trójkąt zajmuje dokładnie **połowę** prostokąta o tej samej podstawie i wysokości, więc wiele osób odruchowo strzela: „dwa razy!”. Kiedy jednak naprawdę przeprowadzisz to doświadczenie, czeka niespodzianka: po dwóch przesypaniach graniastosłup wciąż nie jest pełny – do zapełnienia po brzeg potrzeba **dokładnie trzech** ostrosłupów!

Dlaczego w przestrzeni trójwymiarowej pojawia się właśnie **$\frac{1}{3}$**, a nie $\frac{1}{2}$? Zobacz to na własne oczy dzięki sześcianowi!

## Skąd się bierze jedna trzecia? Dwa dowody na wyobraźnię

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Sześcian z sześciu i z trzech ostrosłupów
caption: 'Suwak rozsuwa ostrosłupy, z których złożony jest sześcian o krawędzi $a$. Przeciągnij bryłę, żeby obejrzeć ją z innej strony. Kolory tylko odróżniają kawałki.'
height: 460
params: { widok: szesc, obrot: -30, pochyl: 24, etap: 0 }
controls:
  - id: widok
    label: Podział
    type: choice
    value: szesc
    options:
      - { value: szesc, label: 6 ostrosłupów }
      - { value: trzy, label: 3 ostrosłupy }
  - { id: rozsun, label: Rozsuń, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: -30, unit: '°' }
steps:
  - title: Sześcian o krawędzi a
    text: 'Jego objętość to $a^3$. W środku wnętrza zaznaczamy punkt i łączymy go ze wszystkimi narożnikami.'
    state: { widok: szesc, rozsun: 0, obrot: -30, etap: 0, jeden: false }
  - title: Sześć piramidek
    text: 'Sześcian rozpada się na **6 jednakowych** ostrosłupów prawidłowych czworokątnych – po jednym na każdej ścianie.'
    state: { widok: szesc, rozsun: 85, obrot: -30, etap: 0, jeden: false }
  - title: Jeden z sześciu
    text: 'Podstawa to ściana sześcianu, a wierzchołek leży w środku sześcianu – więc wysokość to **połowa krawędzi**.'
    state: { widok: szesc, rozsun: 0, obrot: -30, etap: 1, jeden: true }
  - title: Jedna szósta zamienia się w jedną trzecią
    text: '$\frac{1}{6}a^3$ zapisujemy jako $\frac{1}{3} \cdot a^2 \cdot \frac{a}{2}$ – czyli $\frac{1}{3}$ pola podstawy razy wysokość.'
    state: { widok: szesc, rozsun: 0, obrot: -30, etap: 2, jeden: true }
  - title: Drugi sposób – wierzchołek w narożniku
    text: 'Teraz wspólnym wierzchołkiem jest **narożnik** sześcianu. Podstawami są trzy ściany, które go nie dotykają.'
    state: { widok: trzy, rozsun: 0, obrot: -30, etap: 0, jeden: false }
  - title: Trzy przystające ostrosłupy
    text: 'Każdy ma podstawę $a^2$ i wysokość równą **całej** krawędzi: $H = a$ (limonkowa krawędź stoi prostopadle do podstawy).'
    state: { widok: trzy, rozsun: 85, obrot: -30, etap: 1, jeden: false }
  - title: Stąd jedna trzecia
    text: 'Trzy jednakowe bryły wypełniają sześcian, więc każda ma objętość $\frac{1}{3}a^3$.'
    state: { widok: trzy, rozsun: 0, obrot: -30, etap: 2, jeden: false }
parts:
  - id: ostroslupy
    name: Ostrosłupy
    text: 'Jednakowe kawałki, z których składa się sześcian: 6 (wierzchołek w środku) albo 3 (wierzchołek w narożniku).'
  - id: graniastoslup
    name: Sześcian
    text: 'Graniastosłup o krawędzi $a$ i objętości $a^3$.'
  - id: wysokosc
    name: Wysokość ostrosłupa
    text: 'Przy 6 kawałkach $H = \frac{a}{2}$, przy 3 kawałkach $H = a$.'
  - id: obliczenia
    name: Rachunek
    text: 'W obu podziałach wychodzi ten sam wzór: $V = \frac{1}{3} P_p \cdot H$.'
```

### Sposób 1 – sześcian rozcięty na 6 piramidek zbiegających się w środku

Wyobraź sobie sześcian o krawędzi $a$ (jego objętość wynosi $a^3$). Zaznacz punkt $S$ dokładnie w **samym środku wnętrza sześcianu** i połącz go odcinkami ze wszystkimi $8$ narożnikami.

W ten sposób sześcian rozpada się bez ani jednej szczeliny na **$6$ identycznych ostrosłupów prawidłowych czworokątnych** (po jednym opartym na każdej z sześciu ścian sześcianu – na podłodze, suficie i czterech ścianach bocznych!).

Przyjrzyj się jednemu z tych sześciu ostrosłupów:
- jego podstawa to jedna ściana sześcianu: **$P_p = a^2$**,
- jego czubek leży w samym środku sześcianu, więc jego wysokość to dokładnie **połowa krawędzi sześcianu**: **$H = \frac{a}{2}$**,
- jego objętość to dokładnie $\frac{1}{6}$ objętości całego sześcianu!

```derivation
title: 'Przekształcenie – jak z jednej szóstej powstaje jedna trzecia?'
task: 'V_{\text{ostrosłupa}} = \frac{1}{3} P_p \cdot H'
idea: 'Jedna z sześciu jednakowych piramidek to $\frac{1}{6}$ sześcianu o objętości $a^3$. Rozkładamy ten zapis na czynniki tak, żeby wyłoniły się z niego pole podstawy piramidki ($a^2$ – ściana sześcianu) i jej wysokość ($\frac{a}{2}$ – od ściany do środka sześcianu).'
steps:
  - text: 'Sześć jednakowych piramidek wypełnia sześcian bez szczelin, więc jedna ma szóstą część jego objętości:'
    eq: 'V_{\text{ostrosłupa}} = \frac{1}{6} a^3'
    op: 'Rozkładamy $\frac{1}{6} = \frac{1}{3} \cdot \frac{1}{2}$'
    why: 'Wysokość piramidki to połowa krawędzi, więc w wyniku musi się pojawić „połówka”. Dlatego szóstą część rozbijamy na trzecią i połowę: $\frac{1}{3} \cdot \frac{1}{2} = \frac{1}{6}$.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot \frac{1}{2} \cdot a^3'
    op: 'Rozkładamy $a^3 = a^2 \cdot a$'
    why: '$a^3$ to $a \cdot a \cdot a$: dwa czynniki tworzą $a^2$ – pole ściany sześcianu – a trzeci zostaje osobno.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot \frac{1}{2} \cdot a^2 \cdot a'
    op: 'Łączymy połowę z krawędzią: $\frac{1}{2} \cdot a = \frac{a}{2}$'
    why: 'Kolejność czynników w mnożeniu nie ma znaczenia, więc możemy je przestawić i pogrupować tak, jak nam wygodnie.'
  - eq: 'V_{\text{ostrosłupa}} = \frac{1}{3} \cdot a^2 \cdot \frac{a}{2}'
    op: 'Rozpoznajemy $P_p = a^2$ i $H = \frac{a}{2}$'
    why: 'Podstawą piramidki jest ściana sześcianu o polu $a^2$, a jej wierzchołek leży w środku sześcianu – w odległości połowy krawędzi od podstawy.'
final: 'V_{\text{ostrosłupa}} = \frac{1}{3} P_p \cdot H'
result: 'Liczba $\frac{1}{6}$ rozbiła się naturalnie na czynnik $\frac{1}{3}$ oraz czynnik $\frac{1}{2}$, który wszedł w wysokość $H = \frac{a}{2}$!'
```

### Sposób 2 – sześcian złożony z 3 przystających ostrosłupów skośnych

Można też wybrać jeden z narożników sześcianu jako wspólny czubek $S$. Wtedy trzy ściany sześcianu, które **nie** dotykają punktu $S$ (np. podłoga, tylna ściana i prawa ściana), stają się podstawami **3 identycznych ostrosłupów**! Każdy z nich ma podstawę $P_p = a^2$ i pełną wysokość $H = a$, a wszystkie trzy razem tworzą cały sześcian o objętości $a^3$. Stąd objętość każdego z nich wynosi dokładnie $\frac{1}{3} a^3 = \frac{1}{3} P_p \cdot H$!

```callout
kind: definicja
title: Objętość ostrosłupa
text: 'Objętość każdego ostrosłupa (niezależnie od kształtu jego podstawy!) jest równa **jednej trzeciej** iloczynu pola jego podstawy $P_p$ i wysokości ostrosłupa $H$: **$V = \frac{1}{3} P_p \cdot H$**. Pamiętaj: wstawiamy tu pionową wysokość bryły **$H$**, a nie wysokość ściany bocznej $h_b$!'
```

```callout
kind: ciekawostka
title: Dlaczego w 2D jest ½, a w 3D jest ⅓?
text: 'W 2D zwężający się trójkąt maleje w **jednym** wymiarze (szerokość spada liniowo do zera). W 3D piramida zwęża się jednocześnie w **dwóch** wymiarach (i długość, i szerokość maleją do zera!), więc w połowie wysokości jej przekrój ma już tylko $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$ pola podstawy! Dlatego ubywa znacznie więcej przestrzeni i zostaje dokładnie $\frac{1}{3}$ graniastosłupa.'
```

## Piramidy i dachy w liczbach

### Przykład 1 – Wielka Piramida Cheopsa w Gizie

Wielka Piramida Cheopsa w Egipcie ma kształt bardzo zbliżony do ostrosłupa prawidłowego czworokątnego. W uproszczonym modelu jej pierwotna krawędź podstawy wynosiła $a \approx 230\ \text{m}$, a pierwotna wysokość $H \approx 147\ \text{m}$ (dziś bez czubka ma ok. $139\ \text{m}$). Oszacujmy objętość tej monumentalnej budowli.

```derivation
title: 'Przykład 1 – szacowanie objętości Piramidy Cheopsa'
intro: 'Uproszczony model: ostrosłup prawidłowy czworokątny o krawędzi podstawy $a = 230\ \text{m}$ i wysokości $H = 147\ \text{m}$.'
task: 'V = \frac{1}{3} P_p \cdot H'
idea: 'Objętość ostrosłupa to jedna trzecia objętości graniastosłupa o tej samej podstawie i wysokości – trzy takie ostrosłupy wypełniłyby graniastosłup. Podstawa piramidy to kwadrat o boku $230\ \text{m}$.'
steps:
  - eq: 'P_p = 230^2 = 52\,900\ \text{m}^2'
    note: 'To powierzchnia ponad $7$ pełnowymiarowych boisk piłkarskich!'
    op: 'Wstawiamy $P_p$ i $H = 147\ \text{m}$ do wzoru'
  - eq: 'V = \frac{1}{3} \cdot 52\,900 \cdot 147'
    op: 'Najpierw dzielimy: $147 : 3 = 49$'
    why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$, a czynnik do podzielenia możemy wybrać. $147$ dzieli się przez $3$ bez reszty, bo suma cyfr $1 + 4 + 7 = 12$ dzieli się przez $3$.'
  - eq: 'V = 52\,900 \cdot 49'
    op: 'Mnożymy'
    why: 'Wygodnie: $49 = 50 - 1$, więc $52\,900 \cdot 49 = 52\,900 \cdot 50 - 52\,900 = 2\,645\,000 - 52\,900$.'
final: 'V = 2\,592\,100\ \text{m}^3'
result: 'Piramida Cheopsa ma objętość ponad **$2{,}59$ miliona metrów sześciennych**!'
```

### Przykład 2 – Szklana Piramida w Luwrze (Paryż)

Zaprojektowana przez architekta Ieoh Ming Peia i otwarta w 1989 roku szklana piramida na dziedzińcu muzeum w Luwrze ma kształt ostrosłupa prawidłowego czworokątnego. W uproszczonym modelu przyjmijmy krawędź podstawy $a = 35\ \text{m}$ oraz wysokość $H = 21\ \text{m}$ (dokładne wymiary to ok. $35{,}4\ \text{m}$ i $21{,}6\ \text{m}$).

```derivation
title: 'Przykład 2 – objętość Piramidy w Luwrze'
intro: 'Uproszczony model: ostrosłup prawidłowy czworokątny o krawędzi podstawy $a = 35\ \text{m}$ i wysokości $H = 21\ \text{m}$.'
task: 'V = \frac{1}{3} P_p \cdot H'
idea: 'Szklana piramida to ostrosłup prawidłowy czworokątny: jej objętość to jedna trzecia iloczynu pola kwadratowej podstawy i wysokości.'
steps:
  - eq: 'P_p = 35^2 = 1225\ \text{m}^2'
    op: 'Wstawiamy $P_p$ i $H = 21\ \text{m}$ do wzoru'
  - eq: 'V = \frac{1}{3} \cdot 1225 \cdot 21'
    op: 'Najpierw dzielimy: $21 : 3 = 7$'
    why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$ – wybieramy czynnik, który dzieli się bez reszty. $1225$ się nie dzieli (suma cyfr to $10$), a $21$ – tak.'
  - eq: 'V = 1225 \cdot 7'
final: 'V = 8575\ \text{m}^3'
```

*Porównanie skali:* piramida Cheopsa jest „tylko” ok. $7$ razy wyższa od piramidy w Luwrze, ale jej objętość jest aż ponad **$300$ razy większa** ($2\,592\,100 : 8575 \approx 302$)! W trzech wymiarach objętość rośnie proporcjonalnie do sześcianu skali ($7^3 = 343$).

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Dach wieży: najpierw H, potem objętość'
caption: 'Liczby z Przykładu 3: $a = 8\ \text{m}$, $h_b = 5\ \text{m}$. Przeciągnij bryłę albo użyj suwaka, żeby ją obrócić.'
height: 460
params: { a: 8, dane: hb, hb: 5, jedn: m, pokaz: 'H,hb' }
controls:
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Co znamy?
    text: 'Krawędź podstawy $a$ i fioletową wysokość ściany bocznej $h_b$ – tę da się zmierzyć na dachu. Do objętości potrzebna jest jednak limonkowa $H$.'
    state: { obrot: 30, trojkat: 0, pokaz: 'H,hb', licz: brak }
  - title: Trójkąt 1 od tyłu
    text: 'Szukamy przyprostokątnej, więc od kwadratu $h_b$ odejmujemy kwadrat połowy boku.'
    state: { obrot: 60, trojkat: 1, szukane: H, pokaz: 'H,hb', licz: brak }
  - title: Pole podstawy
    text: 'Podłoga strychu to kwadrat o boku $8\ \text{m}$.'
    state: { obrot: 30, trojkat: 0, pokaz: 'H', licz: objetosc, etap: 1 }
  - title: Objętość
    text: 'Jedna trzecia pola podstawy razy **wysokość bryły** $H$ – nie $h_b$.'
    state: { obrot: 30, trojkat: 0, pokaz: 'H', licz: objetosc, etap: 3 }
parts:
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Odcinek $SO$ – biegnie **wewnątrz** bryły, prostopadle do podstawy, i spada na jej środek $O$. To z nią liczymy objętość.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: podstawa
    name: Podstawa
    text: 'Wielokąt foremny. Ostrosłup ma tylko **jedną** podstawę – jej pole to $P_p$.'
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”. Dwa boki znasz, trzeci liczysz z twierdzenia Pitagorasa.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

### Przykład 3 – Dach czterospadowy i zadanie odwrotne

```derivation
title: 'Przykład 3a – objętość strychu pod dachem czterospadowym'
intro: 'Dach wieży ma kształt ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 8\ \text{m}$ i wysokości ściany bocznej $h_b = 5\ \text{m}$. Obliczamy objętość strychu.'
task: 'V = \frac{1}{3} P_p \cdot H'
idea: 'Do objętości potrzebna jest pionowa wysokość bryły $H$, a znamy wysokość ściany bocznej $h_b$. Łączy je Trójkąt 1: $H$ stoi prostopadle do podstawy, więc kąt prosty leży między $H$ a odcinkiem $\frac{a}{2} = 4\ \text{m}$ (od środka podstawy do środka krawędzi), a $h_b$ – naprzeciw niego – jest przeciwprostokątną.'
steps:
  - text: 'Szukamy przyprostokątnej $H$, więc od kwadratu przeciwprostokątnej $h_b$ odejmujemy kwadrat drugiej przyprostokątnej:'
    eq: 'H = \sqrt{5^2 - 4^2}'
    op: 'Pod pierwiastkiem najpierw kwadraty, potem odejmowanie'
  - eq: 'H = \sqrt{25 - 16} = \sqrt{9}'
    op: 'Wyciągamy pierwiastek: $3 \cdot 3 = 9$'
  - eq: 'H = 3\ \text{m}'
    op: 'Wstawiamy $P_p = 8^2$ i $H = 3\ \text{m}$ do wzoru na objętość'
    why: 'Podłoga strychu to kwadrat o boku $8\ \text{m}$. Czynnik $\frac{1}{3}$ od razu skraca się z wysokością $3\ \text{m}$, bo $\frac{1}{3} \cdot 3 = 1$.'
  - eq: 'V = \frac{1}{3} \cdot 8^2 \cdot 3'
final: 'V = 64\ \text{m}^3'
```

```derivation
title: 'Przykład 3b – zadanie odwrotne: szukamy wysokości H'
intro: 'Ostrosłup prawidłowy czworokątny ma objętość $V = 120\ \text{cm}^3$ i krawędź podstawy $a = 6\ \text{cm}$. Wyznaczamy jego wysokość $H$.'
task: '\frac{1}{3} P_p \cdot H = V'
idea: 'Znamy objętość, a szukamy wysokości. Po wstawieniu danych do wzoru $V = \frac{1}{3} P_p \cdot H$ dostajemy zwykłe równanie z niewiadomą $H$ – rozwiązujemy je jak na wadze szalkowej.'
steps:
  - text: 'Podstawa to kwadrat o polu $P_p = 6^2 = 36\ \text{cm}^2$:'
    eq: '\frac{1}{3} \cdot 36 \cdot H = 120'
    op: 'Liczymy $\frac{1}{3} \cdot 36 = 12$'
    why: 'Trzecia część z $36$ to $36 : 3 = 12$. Po lewej zostaje $12$ razy niewiadoma $H$.'
  - eq: '12H = 120'
    op: 'Dzielimy obie strony przez $12$'
    why: 'Dwanaście jednakowych $H$ daje razem $120$, więc jedno $H$ jest dwanaście razy mniejsze. Dzieląc obie strony przez tę samą liczbę, zachowujemy równowagę.'
  - eq: 'H = 120 : 12'
final: 'H = 10\ \text{cm}'
```

## Mini-projekt architektoniczny: bryły wokół nas

Matematyka z rozdziałów o graniastosłupach i ostrosłupach pozwala opisywać prawdziwe budowle i dzieła architektury. Możesz zrealizować ten mini-projekt samodzielnie albo w dwuosobowym zespole!

```steps
title: 'Mini-projekt: Matematyk w mieście (analiza obiektu architektonicznego)'
steps:
  - icon: '1'
    title: 'Wybierz obiekt ze świata architektury lub sztuki'
    text: 'Może to być słynna budowla (piramida w Luwrze, obelisk, wieża kościelna z ostrosłupowym hełmem, nowoczesny pawilon) albo budynek z Twojej okolicy (altana, wieża widokowa, dach ratusza).'
  - icon: '2'
    title: 'Stwórz uproszczony model geometryczny'
    text: 'Rozbij obiekt na znane bryły (graniastosłupy proste i ostrosłupy prawidłowe). Zapisz, jakie uproszczenia przyjmujesz (np. pomijamy grubość ścian, zaokrąglamy wymiary do pełnych metrów).'
  - icon: '3'
    title: 'Wykonaj obliczenia geometryczne'
    text: 'Oblicz najważniejsze wielkości: pole podstawy, brakujące odcinki (np. $h_b$ z Pitagorasa), pole poszycia dachu lub elewacji oraz całkowitą objętość wnętrza.'
  - icon: '4'
    title: 'Zaprezentuj wyniki i dodaj porównanie ze skalą'
    text: 'Przygotuj plakat lub 3–4 slajdy ze zdjęciem, szkicem z wymiarami, przejrzystymi obliczeniami oraz jednym obrazowym porównaniem (np. ile klas szkolnych albo basenów zmieściłoby się w środku!).'
done: 'Gotowy projekt pokaże, że bryły z podręcznika naprawdę budują otaczający świat!'
```

```reveal
title: Wzorcowy przykład mini-projektu – wieża widokowa
prompt: 'Drewniana wieża widokowa składa się z dolnej części w kształcie graniastosłupa prawidłowego czworokątnego ($a = 4\ \text{m}$, wysokość $H_1 = 9\ \text{m}$) oraz czterospadowego dachu w kształcie ostrosłupa prawidłowego czworokątnego (ta sama podstawa $a = 4\ \text{m}$, wysokość dachu $H_2 = 3\ \text{m}$). Oblicz całkowitą objętość wieży oraz powierzchnię dachu.'
hint: 'Dodaj objętość graniastosłupa i ostrosłupa. Do pola dachu najpierw wyznacz $h_b$ z Trójkąta 1 ($\frac{a}{2} = 2\ \text{m}$, $H_2 = 3\ \text{m}$).'
parts:
  - label: 'a) objętość wieży'
    task: 'V = V_1 + V_2'
    idea: 'Wieża to dwie bryły postawione jedna na drugiej, więc ich objętości dodajemy. Obie mają tę samą kwadratową podstawę. Graniastosłup: pole podstawy razy wysokość. Dach-ostrosłup: jedna trzecia tego iloczynu – trzy takie dachy wypełniłyby graniastosłup o tej samej podstawie i wysokości.'
    steps:
      - eq: 'P_p = 4^2 = 16\ \text{m}^2'
        op: 'Dolna część – graniastosłup o wysokości $H_1 = 9\ \text{m}$'
      - eq: 'V_1 = 16 \cdot 9 = 144\ \text{m}^3'
        op: 'Dach – ostrosłup o wysokości $H_2 = 3\ \text{m}$'
        why: 'We wzorze na ostrosłup jest czynnik $\frac{1}{3}$ – tutaj skraca się z wysokością $3$, bo $\frac{1}{3} \cdot 3 = 1$.'
      - eq: 'V_2 = \frac{1}{3} \cdot 16 \cdot 3 = 16\ \text{m}^3'
        op: 'Dodajemy obie objętości'
      - eq: 'V = 144 + 16'
        note: 'To mniej więcej tyle, ile wynosi objętość jednej małej sali lekcyjnej!'
    final: 'V = 160\ \text{m}^3'
  - label: 'b) powierzchnia dachu'
    task: 'P_b = 4 \cdot \frac{a \cdot h_b}{2}'
    idea: 'Dach to $4$ jednakowe trójkąty o podstawie $a = 4\ \text{m}$ i wysokości $h_b$. Wysokość ściany $h_b$ liczymy z Trójkąta 1: wysokość dachu $H_2$ stoi prostopadle do podstawy, więc kąt prosty jest między $H_2$ a odcinkiem $\frac{a}{2} = 2\ \text{m}$, a $h_b$ leży naprzeciw niego – jest przeciwprostokątną.'
    steps:
      - text: 'Szukamy przeciwprostokątnej, więc kwadraty przyprostokątnych dodajemy:'
        eq: 'h_b = \sqrt{3^2 + 2^2} = \sqrt{9 + 4}'
        op: 'Dodajemy pod pierwiastkiem'
        why: '$13$ nie jest kwadratem liczby całkowitej ani nie ma czynnika będącego kwadratem, więc dokładny wynik zostaje pod pierwiastkiem.'
      - eq: 'h_b = \sqrt{13}\ \text{m}'
        note: 'W przybliżeniu $h_b \approx 3{,}61\ \text{m}$.'
        op: 'Pole czterech trójkątnych połaci'
        why: 'Pole trójkąta to połowa iloczynu podstawy i wysokości opuszczonej na tę podstawę – a $h_b$ spada pod kątem prostym na środek krawędzi podstawy.'
      - eq: 'P_b = 4 \cdot \frac{4 \cdot \sqrt{13}}{2}'
        op: 'Skracamy: $\frac{4}{2} = 2$, a $4 \cdot 2 = 8$'
    final: 'P_b = 8\sqrt{13}\ \text{m}^2 \approx 28{,}8\ \text{m}^2'
```

```reveal
title: Zadanie treningowe – objętość ostrosłupa prawidłowego trójkątnego
prompt: 'Oblicz objętość ostrosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 6\ \text{cm}$ i wysokości bryły $H = 10\ \text{cm}$.'
hint: 'Najpierw policz pole trójkąta równobocznego $P_p = \frac{a^2\sqrt{3}}{4}$, a potem wstaw do wzoru $V = \frac{1}{3} P_p \cdot H$.'
idea: 'Objętość ostrosłupa to jedna trzecia pola podstawy razy wysokość. Podstawa to trójkąt równoboczny o polu $\frac{a^2\sqrt{3}}{4}$ – połowa iloczynu boku $a$ i wysokości trójkąta $\frac{a\sqrt{3}}{2}$.'
steps:
  - eq: 'P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4}'
    op: 'Skracamy: $36 : 4 = 9$'
  - eq: 'P_p = 9\sqrt{3}\ \text{cm}^2'
    op: 'Wstawiamy $P_p$ i $H = 10\ \text{cm}$ do wzoru $V = \frac{1}{3} P_p \cdot H$'
    why: 'Trzy jednakowe ostrosłupy wypełniają graniastosłup o tej samej podstawie i wysokości – dlatego jeden ostrosłup to $\frac{1}{3}$ iloczynu $P_p \cdot H$.'
  - eq: 'V = \frac{1}{3} \cdot 9\sqrt{3} \cdot 10'
    op: 'Najpierw dzielimy: $9 : 3 = 3$'
    why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$ – wybieramy czynnik $9$, który dzieli się bez reszty.'
  - eq: 'V = 3\sqrt{3} \cdot 10'
final: 'V = 30\sqrt{3}\ \text{cm}^3'
```

## Sprawdź się

```quiz
title: 'Quiz: objętość ostrosłupów'
questions:
  - question: 'Graniastosłup i ostrosłup mają jednakowe podstawy i jednakowe wysokości. Objętość ostrosłupa wynosi 25 cm³. Jaką objętość ma graniastosłup?'
    options:
      - text: '$75\ \text{cm}^3$'
        correct: true
      - text: '$50\ \text{cm}^3$'
        feedback: 'Ostrosłup to ⅓ objętości graniastosłupa, a nie ½ – więc graniastosłup jest 3 razy większy!'
      - text: '$125\ \text{cm}^3$'
        feedback: 'Mnożymy objętość ostrosłupa przez 3, a nie przez 5.'
      - text: '$25\ \text{cm}^3$'
        feedback: 'Bryły mają tę samą podstawę i wysokość, ale ostrosłup zwęża się do punktu, więc ma 3 razy mniejszą objętość.'
    explanation: 'Ponieważ $V_{\text{ostrosłupa}} = \frac{1}{3} V_{\text{graniastosłupa}}$, objętość graniastosłupa wynosi $3 \cdot 25 = 75\ \text{cm}^3$.'
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 9 cm i wysokość 4 cm. Ile wynosi jego objętość?'
    options:
      - text: '$108\ \text{cm}^3$'
        correct: true
      - text: '$324\ \text{cm}^3$'
        feedback: 'Zapomniano o czynniku $\frac{1}{3}$! 324 cm³ to objętość graniastosłupa o tej samej podstawie i wysokości.'
      - text: '$162\ \text{cm}^3$'
        feedback: 'Podzielono przez 2 zamiast przez 3.'
      - text: '$36\ \text{cm}^3$'
        feedback: 'Pole podstawy to $81\ \text{cm}^2$, więc $V = \frac{1}{3} \cdot 81 \cdot 4 = 108\ \text{cm}^3$.'
    explanation: |
      Pole kwadratowej podstawy wynosi:

      $$
      P_p = 9^2 = 81\ \text{cm}^2
      $$

      Podstawiamy do wzoru na objętość ostrosłupa (skracając $81 : 3 = 27$):

      $$
      V = \frac{1}{3} \cdot 81 \cdot 4
      $$

      $$
      V = 27 \cdot 4 = 108\ \text{cm}^3
      $$
  - question: 'Sześcian o krawędzi 6 cm podzielono ze środka na 6 jednakowych ostrosłupów prawidłowych czworokątnych. Jaką wysokość H i jaką objętość V ma każdy z tych ostrosłupów?'
    options:
      - text: '$H = 3\ \text{cm},\ V = 36\ \text{cm}^3$'
        correct: true
      - text: '$H = 6\ \text{cm},\ V = 72\ \text{cm}^3$'
        feedback: 'Czubek każdej z 6 piramidek leży w środku sześcianu, więc wysokość to połowa krawędzi (3 cm), a objętość to ⅙ objętości sześcianu (216 : 6 = 36 cm³).'
      - text: '$H = 3\ \text{cm},\ V = 72\ \text{cm}^3$'
        feedback: 'Objętość całego sześcianu to $6^3 = 216\ \text{cm}^3$; podziel przez 6 ostrosłupów: $216 : 6 = 36\ \text{cm}^3$.'
      - text: '$H = 6\ \text{cm},\ V = 36\ \text{cm}^3$'
        feedback: 'Gdyby wysokość wynosiła 6 cm, ostrosłup sięgałby aż do przeciwległej ściany i zmieściłyby się tylko 3 takie ostrosłupy.'
    explanation: |
      Środek sześcianu leży w połowie jego krawędzi:

      $$
      H = 6 : 2 = 3\ \text{cm}
      $$

      Objętość całego sześcianu to $6^3 = 216\ \text{cm}^3$, więc jedna z $6$ piramidek ma objętość:

      $$
      V = 216 : 6 = 36\ \text{cm}^3
      $$

      Zgadza się to również ze wzorem: $\frac{1}{3} \cdot 36 \cdot 3 = 36\ \text{cm}^3$.
  - question: 'Ostrosłup prawidłowy czworokątny ma objętość 200 cm³ i wysokość 6 cm. Jaką długość ma krawędź jego podstawy?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$100\ \text{cm}$'
        feedback: '$100\ \text{cm}^2$ to POLE podstawy ($a^2 = 100$) – trzeba jeszcze wyciągnąć pierwiastek!'
      - text: '$5\ \text{cm}$'
        feedback: 'Dla $a = 5\ \text{cm}$ objętość wynosiłaby $\frac{1}{3} \cdot 25 \cdot 6 = 50\ \text{cm}^3$.'
      - text: '$20\ \text{cm}$'
        feedback: 'Po podstawieniu do wzoru dostajemy $2a^2 = 200$, skąd $a^2 = 100$, więc $a = 10\ \text{cm}$.'
    explanation: |
      Podstawiamy dane do wzoru na objętość ostrosłupa:

      $$
      \frac{1}{3} P_p \cdot 6 = 200
      $$

      Upraszczamy lewą stronę ($\frac{1}{3} \cdot 6 = 2$) i dzielimy przez $2$:

      $$
      2 P_p = 200
      $$

      $$
      P_p = 100\ \text{cm}^2
      $$

      Ponieważ podstawa jest kwadratem, krawędź podstawy wynosi:

      $$
      a = \sqrt{100} = 10\ \text{cm}
      $$
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 12 cm i wysokość ściany bocznej hb = 10 cm. Ile wynosi jego objętość?'
    options:
      - text: '$384\ \text{cm}^3$'
        correct: true
      - text: '$480\ \text{cm}^3$'
        feedback: 'Podstawiono wysokość ściany bocznej hb = 10 cm zamiast wysokości bryły H! Najpierw policz $H = \sqrt{10^2 - 6^2} = 8\ \text{cm}$.'
      - text: '$1152\ \text{cm}^3$'
        feedback: 'Zapomniano o pomnożeniu przez $\frac{1}{3}$ we wzorze na objętość ostrosłupa.'
      - text: '$192\ \text{cm}^3$'
        feedback: 'Po skróceniu $144 : 3 = 48$ dostajemy $48 \cdot 8 = 384\ \text{cm}^3$.'
    explanation: |
      Z Trójkąta 1 (dla połowy krawędzi podstawy $\frac{12}{2} = 6\ \text{cm}$) wyznaczamy pionową wysokość bryły:

      $$
      H = \sqrt{10^2 - 6^2} = \sqrt{64}
      $$

      $$
      H = 8\ \text{cm}
      $$

      Teraz obliczamy objętość (skracając $144 : 3 = 48$):

      $$
      V = \frac{1}{3} \cdot 12^2 \cdot 8
      $$

      $$
      V = 48 \cdot 8 = 384\ \text{cm}^3
      $$
```

## Podsumowanie

- Objętość każdego ostrosłupa wynosi **$V = \frac{1}{3} P_p \cdot H$** – dokładnie jedną trzecią objętości graniastosłupa o tej samej podstawie i wysokości.
- Czynnik **$\frac{1}{3}$** widać w rozkładzie sześcianu na **6 piramidek** ze środka ($H = \frac{a}{2}$, więc $\frac{1}{6}a^3 = \frac{1}{3}a^2 \cdot \frac{a}{2}$) lub na **3 przystające ostrosłupy skośne** ($H = a$).
- Do objętości zawsze podstawiaj pionową **wysokość bryły $H$** (jeśli znasz tylko $h_b$ lub $k$, najpierw wyznacz $H$ z twierdzenia Pitagorasa!).
- W zadaniach odwrotnych, aby wyznaczyć $H$ lub $P_p$, pamiętaj, że $3V = P_p \cdot H$.
- Realne budowle (piramidy, dachy, wieże) łatwo analizować jako modele złożone z graniastosłupów i ostrosłupów.
