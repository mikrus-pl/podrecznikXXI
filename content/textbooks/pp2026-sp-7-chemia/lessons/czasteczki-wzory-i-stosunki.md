---
title: "Cząsteczki: jak czytać wzory i stosunki liczbowe atomów"
requirements: ["3.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest cząsteczka i dlaczego ważna jest w niej zarówno liczba atomów, jak i kolejność ich połączeń,'
  - 'odróżnisz indeks dolny od współczynnika stechiometrycznego przed wzorem,'
  - 'wskażesz nazwy pierwiastków budujących cząsteczkę o podanym wzorze oraz wyznaczysz ich wzajemny stosunek liczbowy.'
keywords: [cząsteczka, wzór sumaryczny, indeks stechiometryczny, współczynnik stechiometryczny, stosunek liczbowy atomów]
---

## Dwie substancje z tych samych klocków

Wyobraź sobie dwie przezroczyste ciecze w dwóch identycznych butelkach. Pierwsza gasi pragnienie i jest niezbędna do życia – to zwykła **woda**. Druga potrafi wybielić włosy, a polana na skaleczenie od razu zaczyna się pienić – to **nadtlenek wodoru**, główny składnik aptecznej wody utlenionej.

Najbardziej zaskakujące jest to, że **obie te substancje zbudowane są dokładnie z tych samych dwóch pierwiastków: wodoru i tlenu!** Skąd więc tak ogromna różnica? W jednej cząsteczce wody na dwa atomy wodoru przypada tylko jeden atom tlenu ($\text{H}_2\text{O}$). W cząsteczce nadtlenku wodoru dołożono jeszcze jeden atom tlenu ($\text{H}_2\text{O}_2$). Jedna maleńka zmiana w składzie zamienia życiodajną wodę w żrący utleniacz!

To jeszcze nie koniec niespodzianek. Pomyśl o literach **K**, **O** i **T**. Możesz ułożyć z nich słowo **KOT**, ale po przestawieniu kolejności tych samych trzech liter powstaje zupełnie inne słowo – **TOK**. W chemii dzieje się dokładnie to samo! Z dwóch atomów węgla, sześciu atomów wodoru i jednego atomu tlenu ($\text{C}_2\text{H}_6\text{O}$) można złożyć **etanol** (ciecz używaną m.in. w płynach do dezynfekcji) albo **eter dimetylowy** (bezbarwny gaz stosowany w aerozolach). Liczba atomów jest identyczna – zmienia się tylko **kolejność ich połączeń**.

## Czym właściwie jest cząsteczka?

W poprzednim rozdziale udało się już poznać atomy i jony. Wiadomo, że pojedynczy atom jest elektrycznie obojętny, natomiast jon ma nadmiar lub niedobór elektronów, więc niesie ładunek dodatni (kation) albo ujemny (anion).

Kiedy dwa lub więcej atomów połączą się ze sobą w trwały sposób w określonej kolejności, a całość nadal nie ma żadnego ładunku elektrycznego (łączna liczba protonów równa się łącznej liczbie elektronów), powstaje **cząsteczka**.

```callout
kind: definicja
title: Cząsteczka
text: '**Cząsteczka** to elektrycznie obojętny zespół co najmniej dwóch atomów połączonych ze sobą w określonej kolejności. Zmiana rodzaju atomów, ich liczby albo kolejności połączeń daje cząsteczkę zupełnie innej substancji.'
```

Cząsteczki mogą tworzyć zarówno **pierwiastki chemiczne** (gdy łączą się atomy tego samego rodzaju), jak i **związki chemiczne** (gdy łączą się atomy różnych pierwiastków):

- **Cząsteczki pierwiastków:** wodór ($\text{H}_2$), tlen ($\text{O}_2$), ozon ($\text{O}_3$), azot ($\text{N}_2$), chlor ($\text{Cl}_2$). Zwróć uwagę na tlen ($\text{O}_2$, którym oddychamy) i ozon ($\text{O}_3$, gaz o ostrym zapachu, który chroni Ziemię przed promieniowaniem UV w górnych warstwach atmosfery) – różni je tylko liczba połączonych atomów tlenu!
- **Cząsteczki związków chemicznych:** woda ($\text{H}_2\text{O}$), tlenek węgla(IV) ($\text{CO}_2$), amoniak ($\text{NH}_3$), metan ($\text{CH}_4$), glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$).

```callout
kind: ciekawostka
title: Ten sam wzór, dwa różne światy
text: 'Substancje zbudowane z identycznej liczby takich samych atomów, ale połączonych w innej kolejności, nazywa się w chemii **izomerami**. W etanolu dwa atomy węgla trzymają się siebie, a tlen siedzi z boku ($\text{C}-\text{C}-\text{O}$). W eterze dimetylowym atom tlenu wchodzi dokładnie pomiędzy dwa atomy węgla ($\text{C}-\text{O}-\text{C}$). Ten drobny szczegół decyduje o tym, że w temperaturze pokojowej etanol jest cieczą, a eter – gazem!'
```

## Jak czytać wzory sumaryczne: indeks dolny a współczynnik

Zanim poznasz reguły zapisu, zobacz, co kryje się za małą cyfrą na dole i dużą liczbą z przodu.

```scene
model: chemia/modele-czasteczek
title: Indeks na dole, współczynnik z przodu
caption: 'Policz kulki i porównaj z zapisem. Kolory i wielkości kulek są umowne; kształty cząsteczek narysowano w rzucie na płaszczyznę.'
height: 440
params: { czasteczka: h2o, model: kulkowy, ile: 1 }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: h2o
    options:
      - { value: h2, label: 'H₂' }
      - { value: o2, label: 'O₂' }
      - { value: n2, label: 'N₂' }
      - { value: h2o, label: 'H₂O' }
      - { value: h2o2, label: 'H₂O₂' }
      - { value: co2, label: 'CO₂' }
      - { value: nh3, label: 'NH₃' }
  - { id: ile, label: Współczynnik (liczba cząsteczek), type: slider, min: 1, max: 3, step: 1, value: 1 }
  - id: model
    label: Model
    type: choice
    value: kulkowy
    options: [{ value: kulkowy, label: kulkowo-pręcikowy }, { value: czaszowy, label: czaszowy }]
steps:
  - title: Jedna cząsteczka wody
    text: 'Dwie białe kulki to atomy wodoru, czerwona to atom tlenu. Zapis $\text{H}_2\text{O}$ mówi to samo: mała dwójka przy $\text{H}$ to **indeks** – dwa atomy wodoru w jednej cząsteczce.'
    state: { czasteczka: h2o, ile: 1, model: kulkowy }
  - title: Gdzie jest jedynka?
    text: 'Przy $\text{O}$ nie ma żadnej cyfry, a na rysunku jest jeden atom tlenu. Jedynek w chemii się nie pisze – brak indeksu znaczy zawsze **1 atom**.'
    state: { czasteczka: h2o, ile: 1, model: kulkowy }
    focus: licznik
  - title: Liczba z przodu
    text: 'Zapis $3\ \text{H}_2\text{O}$ to **trzy osobne cząsteczki** wody. Każda wygląda tak samo jak poprzednio. Współczynnik mnoży każdy indeks: wodoru jest $3 \cdot 2 = 6$ atomów, tlenu $3 \cdot 1 = 3$.'
    state: { czasteczka: h2o, ile: 3, model: kulkowy }
  - title: Inny indeks, inna substancja
    text: 'Teraz zmienia się indeks: $\text{H}_2\text{O}_2$. To już nie woda, tylko **jedna** cząsteczka nadtlenku wodoru – ma inną budowę. Współczynnik zmienia ilość, indeks zmienia substancję.'
    state: { czasteczka: h2o2, ile: 1, model: kulkowy }
  - title: Cząsteczka pierwiastka
    text: 'W cząsteczce tlenu $\text{O}_2$ oba atomy są takie same – to cząsteczka **pierwiastka**. Dwa pręciki między kulkami oznaczają wiązanie podwójne.'
    state: { czasteczka: o2, ile: 1, model: kulkowy }
  - title: Stosunek liczbowy atomów
    text: 'W amoniaku $\text{NH}_3$ na 1 atom azotu przypadają 3 atomy wodoru: $\text{N} : \text{H} = 1 : 3$. Stosunek czytamy z jednej cząsteczki – współczynnik z przodu go nie zmienia.'
    state: { czasteczka: nh3, ile: 1, model: kulkowy }
    focus: stosunek
  - title: Twoja kolej
    text: 'Wybierz $\text{CO}_2$ i ustaw współczynnik 2. Zanim spojrzysz na licznik, policz w pamięci: ile jest atomów węgla, a ile tlenu? Potem sprawdź inne cząsteczki.'
    state: { czasteczka: co2, ile: 1, model: kulkowy }
parts:
  - id: model
    name: Atomy w modelu
    text: 'Każda kulka to jeden atom. Kolory są umowne: wodór – biały, tlen – czerwony, azot – niebieski, węgiel – ciemny, chlor – zielony, siarka – żółta. Wielkość kulek pokazuje, który atom jest większy.'
  - id: wiazania
    name: Wiązania (pręciki)
    text: 'Pręcik to symbol **wiązania chemicznego**. Dwa pręciki obok siebie oznaczają wiązanie podwójne, trzy – potrójne. Widać je tylko w modelu kulkowo-pręcikowym; w prawdziwej cząsteczce żadnych patyczków nie ma.'
  - id: zapis
    name: Wzór sumaryczny
    text: 'Małe cyfry na dole to **indeksy**: liczba atomów w jednej cząsteczce (brak cyfry oznacza 1). Duża liczba z przodu to **współczynnik**: liczba osobnych cząsteczek.'
  - id: licznik
    name: Liczba atomów
    text: 'Atomy każdego pierwiastka policzone na rysunku. Gdy cząsteczek jest kilka, współczynnik mnoży każdy indeks.'
  - id: stosunek
    name: Stosunek liczbowy atomów
    text: 'Ile atomów jednego pierwiastka przypada na atomy drugiego w **jednej** cząsteczce. Jeśli liczby mają wspólny dzielnik, stosunek się skraca.'
```

Chemicy nie rysują za każdym razem wszystkich atomów – posługują się krótkim, precyzyjnym kodem zwanym **wzorem sumarycznym**. Aby bezbłędnie go odczytywać, wystarczy znać trzy proste reguły:

1. **Symbole pierwiastków** zaczynają się zawsze **wielką literą**. Jeśli symbol ma dwie litery, druga jest zawsze **mała**. To kluczowe: $\text{CO}$ to cząsteczka złożona z węgla ($\text{C}$) i tlenu ($\text{O}$), czyli trujący czad, natomiast $\text{Co}$ to pojedynczy atom metalu – kobaltu!
2. **Indeks dolny** (mała cyfra zapisana na dole po prawej stronie symbolu) informuje, **ile atomów danego pierwiastka jest połączonych wewnątrz jednej cząsteczki**. Jeśli za symbolem nie ma żadnej cyfry, oznacza to dokładnie **1 atom** (jedynki w chemii się nie pisze).
3. **Współczynnik stechiometryczny** (duża liczba postawiona **przed** całym wzorem) informuje, **ile osobnych cząsteczek** (albo osobnych, niepołączonych atomów) bierzemy pod uwagę.

Przyjrzyj się uważnie poniższej tabeli – właśnie tu najłatwiej zobaczyć różnicę między małą cyfrą na dole a dużą liczbą z przodu:

| Zapis chemiczny | Co to dokładnie oznacza? | Liczba osobnych drobin | Łączna liczba atomów |
|---|---|---|---|
| $\text{H}$ | jeden pojedynczy atom wodoru | $1$ atom | $1$ atom $\text{H}$ |
| $2\ \text{H}$ | dwa osobne, niepołączone atomy wodoru | $2$ atomy | $2$ atomy $\text{H}$ |
| $\text{H}_2$ | jedna dwuatomowa cząsteczka wodoru | $1$ cząsteczka | $2$ atomy $\text{H}$ |
| $2\ \text{H}_2$ | dwie osobne dwuatomowe cząsteczki wodoru | $2$ cząsteczki | $4$ atomy $\text{H}$ |
| $\text{H}_2\text{O}$ | jedna cząsteczka wody | $1$ cząsteczka | $2$ atomy $\text{H}$, $1$ atom $\text{O}$ |
| $3\ \text{H}_2\text{O}$ | trzy osobne cząsteczki wody | $3$ cząsteczki | $6$ atomów $\text{H}$, $3$ atomy $\text{O}$ |
| $\text{H}_2\text{O}_2$ | jedna cząsteczka nadtlenku wodoru | $1$ cząsteczka | $2$ atomy $\text{H}$, $2$ atomy $\text{O}$ |

```callout
kind: uwaga
title: Nie myl $3\ \text{H}_2\text{O}$ z $\text{H}_2\text{O}_2$!
text: 'Zmiana **współczynnika z przodu** (np. z $\text{H}_2\text{O}$ na $3\ \text{H}_2\text{O}$) zmienia tylko **ilość** tej samej substancji – nadal mamy zwykłą wodę, po prostu trzy cząsteczki zamiast jednej. Zmiana **indeksu dolnego** (np. z $\text{H}_2\text{O}$ na $\text{H}_2\text{O}_2$) zmienia **budowę cząsteczki**, czyli tworzy zupełnie inną substancję!'
```

Jak policzyć łączną liczbę atomów, gdy przed wzorem stoi współczynnik? Działa on dokładnie tak jak nawias w matematyce – **mnoży każdy indeks dolny we wzorze**! Na przykład w zapisie $3\ \text{H}_2\text{O}$:
- liczba atomów wodoru: $3 \cdot 2 = 6$,
- liczba atomów tlenu: $3 \cdot 1 = 3$.

## Nazwy pierwiastków i stosunek liczbowy atomów

Ze wzoru sumarycznego można natychmiast odczytać dwie rzeczy: **jakie pierwiastki** budują cząsteczkę oraz jaki jest ich **wzajemny stosunek liczbowy**.

**Stosunek liczbowy atomów** mówi, ile atomów jednego pierwiastka przypada w cząsteczce na określoną liczbę atomów pozostałych pierwiastków. Zapisujemy go przy użyciu dwukropka, a jeśli wszystkie liczby dzielą się przez ten sam wspólny dzielnik – **skracamy go do najprostszych liczb całkowitych** (dokładnie tak, jak skraca się ułamki na matematyce).

Zobacz, jak to działa na konkretnych przykładach:

- **Woda ($\text{H}_2\text{O}$):** składa się z atomów **wodoru** i **tlenu**. W jednej cząsteczce są $2$ atomy wodoru i $1$ atom tlenu, więc stosunek liczbowy atomów wynosi $\text{H} : \text{O} = 2 : 1$.
- **Amoniak ($\text{NH}_3$):** składa się z atomów **azotu** i **wodoru**. W jednej cząsteczce jest $1$ atom azotu i $3$ atomy wodoru, więc stosunek liczbowy atomów to $\text{N} : \text{H} = 1 : 3$.
- **Kwas siarkowy(VI) ($\text{H}_2\text{SO}_4$):** składa się z **wodoru**, **siarki** i **tlenu**. Stosunek liczbowy atomów: $\text{H} : \text{S} : \text{O} = 2 : 1 : 4$ (nie da się już bardziej skrócić).
- **Glukoza ($\text{C}_6\text{H}_{12}\text{O}_6$):** cukier prosty obecny w owocach i we krwi. Składa się z **węgla**, **wodoru** i **tlenu**. W jednej cząsteczce jest $6$ atomów węgla, $12$ atomów wodoru i $6$ atomów tlenu – zobaczmy poniżej, jak skrócić ten stosunek do najprostszej postaci.

```derivation
title: Skracanie stosunku liczbowego atomów w glukozie
intro: 'Wyznaczamy najprostszy stosunek liczbowy atomów w jednej cząsteczce glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$).'
steps:
  - label: 'Krok 1 – Odczytujemy indeksy dolne ze wzoru'
    text: 'Z zapisu $\text{C}_6\text{H}_{12}\text{O}_6$ odczytujemy liczby atomów w jednej cząsteczce:'
    eq: '\text{C} : \text{H} : \text{O} = 6 : 12 : 6'
    op: 'Dzielimy wszystkie trzy liczby przez ich wspólny dzielnik $6$'
    why: 'Najprostszy stosunek liczbowy zapisujemy za pomocą najmniejszych możliwych liczb całkowitych – tak samo jak przy skracaniu ułamków.'
  - label: 'Krok 2 – Najprostszy stosunek liczbowy'
    eq: '\text{C} : \text{H} : \text{O} = 1 : 2 : 1'
result: 'W glukozie najprostszy stosunek liczbowy atomów wynosi $\text{C} : \text{H} : \text{O} = 1 : 2 : 1$.'
```

```callout
kind: zapamietaj
title: Liczba atomów w cząsteczce a stosunek liczbowy
text: 'Zapis $\text{C}_6\text{H}_{12}\text{O}_6$ mówi, że w **jednej cząsteczce** glukozy siedzi dokładnie $6$ atomów węgla, $12$ wodoru i $6$ tlenu (łącznie $24$ atomy). Natomiast **najprostszy stosunek liczbowy** tych atomów to $1 : 2 : 1$ – oznacza on, że na każdy $1$ atom węgla przypadają $2$ atomy wodoru i $1$ atom tlenu.'
```

Czasem we wzorze ten sam pierwiastek pojawia się w dwóch miejscach, bo wzór podpowiada fragment budowy cząsteczki – na przykład w **kwasie octowym** ($\text{CH}_3\text{COOH}$). Wtedy przed policzeniem stosunku wystarczy **zsumować wszystkie atomy tego samego pierwiastka**.

```derivation
title: Stosunek liczbowy atomów w kwasie octowym
intro: 'Wzór $\text{CH}_3\text{COOH}$ zapisuje ten sam pierwiastek w kilku miejscach – najpierw sumujemy atomy każdego rodzaju, a potem skracamy stosunek.'
steps:
  - label: 'Krok 1 – Sumujemy atomy każdego pierwiastka'
    text: 'Pamiętamy, że brak indeksu oznacza $1$ atom. Liczymy oddzielnie węgiel, wodór i tlen:'
    eq: |
      \begin{aligned}
      \text{C}: &\; 1 + 1 = 2 \\
      \text{H}: &\; 3 + 1 = 4 \\
      \text{O}: &\; 1 + 1 = 2
      \end{aligned}
    op: 'Zapisujemy stosunek liczbowy atomów w jednej cząsteczce'
    why: 'Zestawiamy policzone liczby w kolejności pierwiastków $\text{C} : \text{H} : \text{O}$.'
  - label: 'Krok 2 – Stosunek przed skróceniem'
    eq: '\text{C} : \text{H} : \text{O} = 2 : 4 : 2'
    op: 'Dzielimy wszystkie trzy liczby przez wspólny dzielnik $2$'
    why: 'Wszystkie trzy liczby są parzyste, więc po podzieleniu przez $2$ dostaniemy najprostszy stosunek liczbowy.'
  - label: 'Krok 3 – Najprostszy stosunek liczbowy'
    eq: '\text{C} : \text{H} : \text{O} = 1 : 2 : 1'
result: 'W kwasie octowym najprostszy stosunek liczbowy atomów wynosi $\text{C} : \text{H} : \text{O} = 1 : 2 : 1$.'
```

Zauważ, jak ciekawy wniosek z tego płynie: glukoza i kwas octowy mają dokładnie taki sam najprostszy stosunek liczbowy atomów ($1 : 2 : 1$), ale zupełnie inną liczbę atomów w cząsteczce i inną budowę – jedna jest słodkim cukrem, a druga kwaśnym octem!

```steps
title: Jak odczytać wzór sumaryczny krok po kroku
steps:
  - icon: '1️⃣'
    title: Rozdziel symbole po wielkich literach
    text: 'Każda wielka litera zaczyna nowy symbol pierwiastka (z opcjonalną małą literą po niej). Korzystając z układu okresowego, odczytaj pełne nazwy wszystkich pierwiastków.'
  - icon: '2️⃣'
    title: Odczytaj indeksy dolne
    text: 'Sprawdź małą cyfrę po prawej stronie każdego symbolu. Brak cyfry oznacza zawsze $1$. Jeśli ten sam pierwiastek występuje we wzorze więcej niż raz (jak w $\text{CH}_3\text{COOH}$), zsumuj jego atomy.'
  - icon: '3️⃣'
    title: Uwzględnij współczynnik przed wzorem (jeśli jest)
    text: 'Jeśli przed wzorem stoi duża liczba, mówi ona o liczbie osobnych cząsteczek. Aby poznać łączną liczbę atomów, pomnóż każdy indeks przez ten współczynnik.'
  - icon: '4️⃣'
    title: Zapisz i skróć stosunek liczbowy
    text: 'Zestaw liczby atomów w jednej cząsteczce za pomocą dwukropka. Jeżeli wszystkie mają wspólny dzielnik większy od $1$, podziel je przez niego, aby otrzymać najprostszy stosunek.'
done: Potrafię bezbłędnie rozszyfrować każdy wzór sumaryczny!
```

## Ćwiczenia i zadania

```match
title: Połącz zapis chemiczny z jego dokładnym znaczeniem
pairs:
  - { left: '$\text{H}_2$', right: 'jedna dwuatomowa cząsteczka wodoru' }
  - { left: '$2\ \text{H}$', right: 'dwa osobne, niepołączone atomy wodoru' }
  - { left: '$3\ \text{H}_2\text{O}$', right: 'trzy osobne cząsteczki wody (łącznie 6 atomów H i 3 atomy O)' }
  - { left: '$\text{H}_2\text{O}_2$', right: 'jedna cząsteczka nadtlenku wodoru (po 2 atomy H i O)' }
  - { left: '$\text{CO}$', right: 'cząsteczka związku węgla i tlenu (stosunek 1 : 1)' }
  - { left: '$\text{Co}$', right: 'jeden pojedynczy atom kobaltu' }
```

```reveal
title: Zadanie 1 – rozszyfruj skład i stosunek
prompt: 'Podaj nazwy pierwiastków budujących podane cząsteczki oraz wyznacz ich najprostszy stosunek liczbowy atomów: (a) metan $\text{CH}_4$, (b) tlenek siarki(VI) $\text{SO}_3$, (c) etan $\text{C}_2\text{H}_6$.'
hint: 'W podpunkcie (c) zwróć uwagę, że obie liczby w stosunku są parzyste – można je skrócić!'
steps:
  - label: 'Podpunkt (a) – Metan ($\text{CH}_4$)'
    text: 'Pierwiastki: **węgiel** i **wodór**. W cząsteczce jest $1$ atom węgla i $4$ atomy wodoru (nie da się już skrócić):'
    eq: '\text{C} : \text{H} = 1 : 4'
    op: 'Przechodzimy do podpunktu (b) i odczytujemy indeksy w $\text{SO}_3$'
    why: 'Brak cyfry za symbolem siarki oznacza $1$ atom, a indeks $3$ przy tlenie oznacza $3$ atomy tlenu.'
  - label: 'Podpunkt (b) – Tlenek siarki(VI) ($\text{SO}_3$)'
    text: 'Pierwiastki: **siarka** i **tlen**. Liczby $1$ i $3$ nie mają wspólnego dzielnika większego od $1$:'
    eq: '\text{S} : \text{O} = 1 : 3'
    op: 'W podpunkcie (c) zapisujemy najpierw indeksy etanu ($\text{C}_2\text{H}_6$) bez skracania'
    why: 'Zanim skrócimy stosunek, najbezpieczniej odczytać dokładne liczby atomów w jednej cząsteczce.'
  - label: 'Podpunkt (c) – Etan ($\text{C}_2\text{H}_6$), stosunek przed skróceniem'
    text: 'Pierwiastki: **węgiel** i **wodór**. W jednej cząsteczce są $2$ atomy węgla i $6$ atomów wodoru:'
    eq: '\text{C} : \text{H} = 2 : 6'
    op: 'Dzielimy obie liczby przez wspólny dzielnik $2$'
    why: 'Obie liczby są parzyste, więc po podzieleniu przez $2$ otrzymujemy najprostszy stosunek liczbowy.'
  - label: 'Podpunkt (c) – Najprostszy stosunek w etanie'
    eq: '\text{C} : \text{H} = 1 : 3'
result: '(a) węgiel i wodór, $\text{C} : \text{H} = 1 : 4$; (b) siarka i tlen, $\text{S} : \text{O} = 1 : 3$; (c) węgiel i wodór, $\text{C} : \text{H} = 1 : 3$.'
```

```reveal
title: Zadanie 2 – liczenie atomów ze współczynnikiem
prompt: 'Ile osobnych cząsteczek i ile łącznie atomów każdego pierwiastka opisują zapisy: (a) $4\ \text{NH}_3$, (b) $5\ \text{CO}_2$, (c) $2\ \text{H}_3\text{PO}_4$?'
hint: 'Współczynnik z przodu mnoży każdy indeks dolny we wzorze (pamiętaj o niewidocznych jedynkach!).'
steps:
  - label: 'Podpunkt (a) – $4\ \text{NH}_3$ ($4$ cząsteczki amoniaku)'
    text: 'Mnożymy każdy indeks przez współczynnik $4$ (przy azocie stoi niewidoczna jedynka):'
    eq: |
      \begin{aligned}
      \text{N}: &\; 4 \cdot 1 = 4 \\
      \text{H}: &\; 4 \cdot 3 = 12
      \end{aligned}
    op: 'Przechodzimy do podpunktu (b) i mnożymy indeksy w $\text{CO}_2$ przez $5$'
    why: 'Współczynnik $5$ oznacza pięć osobnych cząsteczek tlenku węgla(IV), więc każdą liczbę atomów w cząsteczce bierzemy $5$ razy.'
  - label: 'Podpunkt (b) – $5\ \text{CO}_2$ ($5$ cząsteczek tlenku węgla(IV))'
    eq: |
      \begin{aligned}
      \text{C}: &\; 5 \cdot 1 = 5 \\
      \text{O}: &\; 5 \cdot 2 = 10
      \end{aligned}
    op: 'Przechodzimy do podpunktu (c) i mnożymy wszystkie trzy indeksy w $\text{H}_3\text{PO}_4$ przez $2$'
    why: 'Współczynnik przed wzorem działa jak liczba przed nawiasem – mnoży indeks każdego pierwiastka w cząsteczce.'
  - label: 'Podpunkt (c) – $2\ \text{H}_3\text{PO}_4$ ($2$ cząsteczki kwasu fosforowego(V))'
    eq: |
      \begin{aligned}
      \text{H}: &\; 2 \cdot 3 = 6 \\
      \text{P}: &\; 2 \cdot 1 = 2 \\
      \text{O}: &\; 2 \cdot 4 = 8
      \end{aligned}
result: '(a) $4$ cząsteczki: $4\ \text{N}$ i $12\ \text{H}$; (b) $5$ cząsteczek: $5\ \text{C}$ i $10\ \text{O}$; (c) $2$ cząsteczki: $6\ \text{H}$, $2\ \text{P}$ i $8\ \text{O}$.'
```

```reveal
title: Zadanie 3 – zagadkowy etanol
prompt: 'Wzór etanolu (składnika m.in. płynów dezynfekujących) zapisuje się często jako $\text{C}_2\text{H}_5\text{OH}$. Z ilu pierwiastków i ilu łącznie atomów składa się jedna cząsteczka etanolu? Podaj stosunek liczbowy atomów $\text{C} : \text{H} : \text{O}$.'
hint: 'Policz uważnie wszystkie atomy wodoru – pojawiają się w dwóch miejscach wzoru!'
steps:
  - label: 'Krok 1 – Pierwiastki i suma atomów wodoru'
    text: 'We wzorze $\text{C}_2\text{H}_5\text{OH}$ występują **$3$ pierwiastki**: węgiel, wodór i tlen. Atomy wodoru zapisano w dwóch miejscach, więc najpierw je sumujemy:'
    eq: '5 + 1 = 6'
    op: 'Dodajemy liczby atomów wszystkich trzech pierwiastków'
    why: 'Mamy $2$ atomy węgla, $6$ atomów wodoru i $1$ atom tlenu – ich suma da łączną liczbę atomów w jednej cząsteczce.'
  - label: 'Krok 2 – Łączna liczba atomów w cząsteczce'
    eq: '2 + 6 + 1 = 9'
    op: 'Zestawiamy policzone liczby w stosunek $\text{C} : \text{H} : \text{O}$'
    why: 'Sprawdzamy na koniec, czy liczby atomów mają wspólny dzielnik większy od $1$.'
  - label: 'Krok 3 – Stosunek liczbowy atomów'
    eq: '\text{C} : \text{H} : \text{O} = 2 : 6 : 1'
    note: 'Stosunku nie da się skrócić, ponieważ atom tlenu jest tylko jeden.'
result: 'Jedna cząsteczka etanolu składa się z **$3$ pierwiastków** i łącznie **$9$ atomów**, a stosunek liczbowy atomów to $\text{C} : \text{H} : \text{O} = 2 : 6 : 1$.'
```

## Sprawdź się

```quiz
title: Sprawdź się – cząsteczki, wzory i stosunki liczbowe
questions:
  - question: 'Które zdanie najdokładniej opisuje cząsteczkę?'
    options:
      - text: 'To elektrycznie obojętny zespół atomów połączonych ze sobą w określonej kolejności.'
        correct: true
      - text: 'To dowolna mieszanina luźnych atomów, które znajdują się w jednym naczyniu.'
        feedback: 'W mieszaninie atomy nie są ze sobą trwale połączone. W cząsteczce atomy tworzą związaną całość o ustalonej kolejności.'
      - text: 'To drobina obdarzona dodatnim lub ujemnym ładunkiem elektrycznym.'
        feedback: 'Drobina obdarzona ładunkiem elektrycznym to jon (kation albo anion). Cząsteczka jest elektrycznie obojętna.'
    explanation: 'Cząsteczka jest elektrycznie obojętna (liczba protonów = liczba elektronów) i składa się z atomów połączonych w określonej kolejności.'
  - question: 'Czym różnią się zapisy 3 H₂O oraz H₂O₂?'
    options:
      - text: '3 H₂O oznacza trzy cząsteczki wody, a H₂O₂ oznacza jedną cząsteczkę innej substancji (nadtlenku wodoru).'
        correct: true
      - text: 'Oba zapisy oznaczają dokładnie tę samą substancję – wodę – tylko w innej ilości.'
        feedback: 'Zmiana indeksu dolnego (z 1 na 2 przy tlenie) zmienia budowę samej cząsteczki, więc powstaje zupełnie inna substancja!'
      - text: '3 H₂O oznacza jedną wielką cząsteczkę złożoną z 9 atomów.'
        feedback: 'Duża cyfra 3 z przodu to współczynnik – oznacza trzy osobne cząsteczki, a nie jedną wielką.'
    explanation: 'Współczynnik z przodu wskazuje liczbę osobnych cząsteczek, a indeks dolny określa liczbę atomów wewnątrz jednej cząsteczki.'
  - question: 'Ile łącznie atomów tlenu znajduje się w zapisie 4 HNO₃?'
    options:
      - text: '12 atomów tlenu'
        correct: true
      - text: '3 atomy tlenu'
        feedback: '3 atomy tlenu są tylko w jednej cząsteczce HNO₃, a tutaj przed wzorem stoi współczynnik 4.'
      - text: '7 atomów tlenu'
        feedback: 'Współczynnika i indeksu dolnego nie dodajemy – mnożymy je przez siebie: 4 · 3 = 12.'
    explanation: 'W jednej cząsteczce HNO₃ są 3 atomy tlenu, więc w 4 takich cząsteczkach jest 4 · 3 = 12 atomów tlenu.'
  - question: 'Jaki jest najprostszy stosunek liczbowy atomów C : H : O w cząsteczce glukozy C₆H₁₂O₆?'
    options:
      - text: '1 : 2 : 1'
        correct: true
      - text: '6 : 12 : 6 (nie da się skrócić)'
        feedback: 'Wszystkie trzy liczby (6, 12 i 6) dzielą się przez 6 – warto skrócić stosunek do najprostszych liczb całkowitych.'
      - text: '2 : 1 : 2'
        feedback: 'Sprawdź kolejność pierwiastków: wodoru jest dwa razy więcej niż węgla i tlenu, więc największa liczba stoi w środku.'
    explanation: |
      Ze wzoru $\text{C}_6\text{H}_{12}\text{O}_6$ odczytujemy najpierw liczby atomów w jednej cząsteczce:

      $$
      \text{C} : \text{H} : \text{O} = 6 : 12 : 6
      $$

      Dzielimy wszystkie trzy liczby przez wspólny dzielnik $6$:

      $$
      \text{C} : \text{H} : \text{O} = 1 : 2 : 1
      $$
  - question: 'Jakie pierwiastki tworzą cząsteczkę o wzorze CO oraz atom o symbolu Co?'
    options:
      - text: 'CO budują węgiel i tlen, a Co to pojedynczy atom kobaltu.'
        correct: true
      - text: 'Oba zapisy oznaczają ten sam związek węgla i tlenu.'
        feedback: 'W chemii wielkość liter ma ścisłe znaczenie! Dwie wielkie litery (CO) to dwa pierwiastki, a wielka i mała (Co) to jeden pierwiastek.'
      - text: 'CO to kobalt, a Co to węgiel i tlen.'
        feedback: 'Jest dokładnie odwrotnie: symbol jednego pierwiastka ma wielką pierwszą literę i małą drugą (Co – kobalt).'
    explanation: 'Każda wielka litera otwiera nowy symbol pierwiastka: C (węgiel) + O (tlen) daje CO, podczas gdy Co oznacza kobalt.'
```

## Podsumowanie

- **Cząsteczka** to elektrycznie obojętny zespół atomów połączonych ze sobą w ściśle określonej kolejności.
- O właściwościach substancji decyduje nie tylko rodzaj i liczba atomów, ale również **kolejność ich połączeń** (np. etanol i eter dimetylowy mają ten sam wzór $\text{C}_2\text{H}_6\text{O}$).
- **Indeks dolny** za symbolem podaje liczbę atomów tego pierwiastka w jednej cząsteczce (brak cyfry oznacza $1$).
- **Współczynnik** przed wzorem podaje liczbę osobnych cząsteczek i mnoży każdy indeks we wzorze.
- **Stosunek liczbowy atomów** odczytujemy z indeksów dolnych i – gdy to możliwe – skracamy przez wspólny dzielnik (np. w $\text{C}_6\text{H}_{12}\text{O}_6$ stosunek $\text{C} : \text{H} : \text{O} = 1 : 2 : 1$).
