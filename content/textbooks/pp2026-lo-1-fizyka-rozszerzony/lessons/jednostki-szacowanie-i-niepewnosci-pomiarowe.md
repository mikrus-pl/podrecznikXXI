---
title: "Jednostki SI, szacowanie, cyfry znaczące i niepewność pomiarowa"
requirements: ["I.1", "I.2", "I.3", "I.4", "I.10", "I.11", "I.12", "I.13", "I.14", "I.15"]
minutes: 45
status: recenzja
goals:
  - wyrazisz jednostki pochodne (niuton, dżul, wat, paskal) przez siedem jednostek podstawowych układu SI oraz zastosujesz analizę wymiarową do wykrywania błędnych wzorów,
  - sprawnie przeliczysz przedrostki SI od piko do tera oraz jednostki złożone, takie jak km/h na m/s i g/cm³ na kg/m³,
  - oszacujesz rząd wielkości wyniku, właściwie policzysz cyfry znaczące i świadomie użyjesz karty wybranych wzorów oraz kalkulatora naukowego,
  - zaplanujesz bezpieczne doświadczenie fizyczne ze wskazaniem hipotezy, zmiennych i rozdzielczości przyrządów,
  - wyznaczysz średnią arytmetyczną oraz niepewność serii pomiarów powtarzanych i zapiszesz wynik końcowy w spójnej postaci.
keywords: [układ SI, jednostki podstawowe, jednostki pochodne, analiza wymiarowa, przedrostki SI, szacowanie rzędu wielkości, cyfry znaczące, niepewność pomiarowa, średnia arytmetyczna, rozdzielczość przyrządu, bezpieczeństwo doświadczeń]
---

## Sonda za 125 milionów dolarów i jedna niezamieniona jednostka

We wrześniu 1999 roku sonda kosmiczna **Mars Climate Orbiter** miała wejść na orbitę wokół Marsa. Zamiast ustabilizować lot na wysokości ponad $150\ \text{km}$ nad powierzchnią planety, statek wszedł w górne warstwy atmosfery marsjańskiej i uległ zniszczeniu. Dochodzenie wykazało przyczynę, która brzmi niemal niewiarygodnie: oprogramowanie dostarczone przez jednego z podwykonawców przesyłało wartość popędu silników korekcyjnych w jednostkach anglosaskich (funt-siła razy sekunda, $\text{lbf}\cdot\text{s}$), podczas gdy komputer nawigacyjny agencji NASA oczekiwał wartości w jednostkach układu SI (niuton razy sekunda, $\text{N}\cdot\text{s}$). Ponieważ $1\ \text{lbf}\cdot\text{s} \approx 4{,}45\ \text{N}\cdot\text{s}$, komputer nawigacyjny przyjmował w obliczeniach wartość przeszło czterokrotnie mniejszą od rzeczywistego popędu silników.

Ta historia pokazuje, że w fizyce **liczba bez jednostki i bez oceny dokładności nie jest jeszcze wynikiem pomiaru**. Zanim przejdziemy do kinematyki, dynamiki i energii na poziomie rozszerzonym, zbudujemy solidny warsztat obliczeniowy i laboratoryjny: od układu SI i analizy wymiarowej, przez szacowanie i cyfry znaczące, aż po planowanie bezpiecznych pomiarów oraz zapis niepewności.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty pomiaru i rachunku
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć podstawowe pojęcia z wcześniejszych etapów nauki.
tabs:
  - label: Projektowanie doświadczenia
    text: 'Dobrze zaplanowane doświadczenie sprawdza **hipotezę** w sposób kontrolowany: zmieniamy celowo tylko jedną wielkość (**zmienną niezależną**), mierzymy efekt (**zmienną zależną**), a pozostałe istotne czynniki utrzymujemy stałe (**zmienne kontrolowane**).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-i-2
    linkLabel: 'Wróć do lekcji o projektowaniu doświadczeń'
  - label: Niepewność i wiarygodność
    text: 'Każdy pomiar rzeczywisty jest obarczony niepewnością – wynika ona zarówno z najmniejszej działki przyrządu pomiarowego, jak i z przypadkowego rozrzutu kolejnych prób. Dopiero przedział $(x - \Delta x,\; x + \Delta x)$ mówi, jak dobrze znamy mierzoną wielkość.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-i-3
    linkLabel: 'Wróć do lekcji o niepewnościach pomiarowych'
  - label: Przedrostki SI i zamiana jednostek
    text: 'Przedrostki układu SI zastępują potęgi dziesiątki (na przykład $1\ \text{km} = 10^3\ \text{m}$, $1\ \text{mm} = 10^{-3}\ \text{m}$), a przelicznik między $\text{m/s}$ i $\text{km/h}$ wynosi dokładnie $3{,}6$, ponieważ $1\ \text{m/s} = 3{,}6\ \text{km/h}$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/skalary-wektory-i-przedrostki
    linkLabel: 'Wróć do lekcji o przedrostkach SI'
  - label: Potęgi dziesiątki i pierwiastki
    text: 'W rachunkach fizycznych stale łączymy potęgi o tej samej podstawie: $10^a \cdot 10^b = 10^{a+b}$, $\frac{10^a}{10^b} = 10^{a-b}$ oraz $(10^a)^b = 10^{a\cdot b}$. Pierwiastek kwadratowy skraca drugą potęgę jednostki wielkości dodatniej (np. czasu): $\sqrt{\text{s}^2} = \text{s}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: 'Wróć do potęg i pierwiastków (matematyka)'
```

## Układ SI: siedem jednostek podstawowych i jednostki pochodne

Cała fizyka – od ruchu planet po prąd w układach scalonych – opiera się na **Międzynarodowym Układzie Jednostek Miar SI** (fr. *Système International d'Unités*). W tym systemie zdefiniowano dokładnie **siedem jednostek podstawowych**, z których budujemy wszystkie pozostałe jednostki (zwane **jednostkami pochodnymi**).

| Wielkość fizyczna | Zwyczajowy symbol | Jednostka podstawowa SI | Symbol jednostki |
| --- | --- | --- | --- |
| długość | $l, s, x, r$ | metr | $\text{m}$ |
| masa | $m$ | kilogram | $\text{kg}$ |
| czas | $t, T$ | sekunda | $\text{s}$ |
| natężenie prądu elektrycznego | $I$ | amper | $\text{A}$ |
| temperatura termodynamiczna | $T$ | kelwin | $\text{K}$ |
| liczność materii | $n$ | mol | $\text{mol}$ |
| światłość | $I_v$ | kandela | $\text{cd}$ |

Zwróć uwagę na dwa istotne szczegóły w tej tabeli. Po pierwsze, **kilogram ($\text{kg}$)** jest jedyną jednostką podstawową SI zawierającą przedrostek w swojej nazwie – jednostką podstawową masy nie jest gram, lecz kilogram. Po drugie, w działach mechaniki i hydrostatyki klasy pierwszej wystarczą wyłącznie trzy pierwsze jednostki podstawowe: **metr ($\text{m}$), kilogram ($\text{kg}$) i sekunda ($\text{s}$)**.

Każdą jednostkę pochodną w mechanice można rozłożyć na iloczyn i iloraz metrów, kilogramów i sekund, wychodząc z definicji fizycznej danej wielkości:

- **Niuton ($\text{N}$)** – jednostka siły. Z II zasady dynamiki $F = m \cdot a$ otrzymujemy:

$$
1\ \text{N} = 1\ \text{kg} \cdot 1\ \frac{\text{m}}{\text{s}^2} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}
$$

- **Dżul ($\text{J}$)** – jednostka pracy i energii. Z definicji pracy siły stałej działającej zgodnie z kierunkiem i zwrotem przemieszczenia $W = F \cdot s$ otrzymujemy:

$$
1\ \text{J} = 1\ \text{N} \cdot 1\ \text{m} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2} \cdot \text{m} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}
$$

- **Wat ($\text{W}$)** – jednostka mocy. Z definicji mocy $P = \frac{W}{t}$ otrzymujemy:

$$
\begin{aligned}
1\ \text{W} &= \frac{1\ \text{J}}{1\ \text{s}} = \frac{1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}}{1\ \text{s}} \\
&= \frac{1\ \text{kg}\cdot\text{m}^2}{\text{s}^2 \cdot \text{s}} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}
\end{aligned}
$$

- **Paskal ($\text{Pa}$)** – jednostka ciśnienia. Z definicji ciśnienia $p = \frac{F}{S}$ otrzymujemy:

$$
\begin{aligned}
1\ \text{Pa} &= \frac{1\ \text{N}}{1\ \text{m}^2} = \frac{1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}}{1\ \text{m}^2} \\
&= \frac{1\ \text{kg}\cdot\text{m}}{\text{s}^2 \cdot \text{m}^2} = 1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}
\end{aligned}
$$

### Analiza wymiarowa – wykrywacz błędów w równaniach fizycznych

W każdym poprawnym równaniu fizycznym **obie strony muszą wyrażać się w tych samych jednostkach** (mieć ten sam wymiar). Co więcej, wolno dodawać lub odejmować wyłącznie wielkości o identycznej jednostce – nie można dodać metrów do sekund ani niutonów do dżuli. Tę własność nazywamy **analizą wymiarową**.

```callout
kind: definicja
title: Analiza wymiarowa (rachunek jednostek)
text: |
  **Analiza wymiarowa** polega na zastąpieniu wszystkich wielkości fizycznych we wzorze ich jednostkami (wyrażonymi przez jednostki podstawowe SI) i sprawdzeniu, czy lewa i prawa strona równania mają tę samą jednostkę. Jednostkę danej wielkości $X$ zapisujemy w nawiasach kwadratowych jako $[X]$.

  Niezgodność jednostek po obu stronach równania **jednoznacznie dowodzi, że wzór jest błędny**. Zgodność jednostek jest warunkiem koniecznym poprawności wzoru, choć sama nie wykrywa pomyłek w bezwymiarowych współczynnikach liczbowych (takich jak $\frac{1}{2}$ lub $2\pi$).
```

```recap
title: Narzędzie matematyczne – ułamki piętrowe i rachunek na literach
prompt: W analizie wymiarowej przekształcamy symbole jednostek według reguł dzielenia ułamków i przekształcania wzorów. Odśwież te zasady, jeśli potrzebujesz.
tabs:
  - label: Ułamki piętrowe i dzielenie
    text: 'Dzielenie ułamka przez kolejną wielkość zastępujemy mnożeniem przez odwrotność: $\frac{a/b}{c} = \frac{a}{b} \cdot \frac{1}{c} = \frac{a}{b\cdot c}$, natomiast $\frac{a}{b/c} = a \cdot \frac{c}{b} = \frac{a\cdot c}{b}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: 'Wróć do ułamków i kolejności działań (matematyka)'
  - label: Przekształcanie wzorów na literach
    text: 'Symbole jednostek ($\text{m}$, $\text{kg}$, $\text{s}$) skracamy, mnożymy i potęgujemy tak samo jak zmienne liczbowe w wyrażeniach algebraicznych (np. $\frac{\text{m}\cdot\text{s}^2}{\text{m}} = \text{s}^2$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: 'Wróć do słownika symboli i wzorów (matematyka)'
```

Sprawdźmy działanie analizy wymiarowej na dwóch klasycznych przykładach mechanicznych – w pierwszym potwierdzimy zgodność wzoru na energię kinetyczną, a w drugim wykryjemy błąd w błędnie zapamiętanym wzorze na okres wahadła matematycznego.

```derivation
title: 'Przykład 1 – Analiza wymiarowa wzoru na energię kinetyczną i okres wahadła'
intro: 'Sprawdzimy za pomocą jednostek podstawowych SI: a) czy wzór $E_k = \frac{1}{2} m v^2$ daje dżul ($\text{J}$), b) czy kandydat na wzór na okres wahadła matematycznego $T = 2\pi \sqrt{\frac{g}{l}}$ może być poprawny (gdzie $g$ oznacza przyspieszenie ziemskie w $\text{m/s}^2$, a $l$ długość nici w $\text{m}$).'
idea: 'Każdą wielkość fizyczną zastępujemy jej jednostką w układzie SI, pomijając czynniki bezwymiarowe (liczby czyste, takie jak $\frac{1}{2}$ czy $2\pi$), a następnie przekształcamy ułamki jednostek według zwykłych reguł algebry.'
parts:
  - label: 'a) jednostka wyrażenia $\frac{1}{2} m v^2$'
    task: '\left[\frac{1}{2} m v^2\right] = [m] \cdot [v]^2'
    steps:
      - eq: '\left[\frac{1}{2} m v^2\right] = \left[\frac{1}{2}\right] \cdot [m] \cdot [v]^2'
        op: 'Podstawiamy jednostki: $\left[\frac{1}{2}\right] = 1$, $[m] = \text{kg}$ oraz $[v] = \frac{\text{m}}{\text{s}}$'
        why: 'Czynnik $\frac{1}{2}$ jest liczbą bezwymiarową, więc w rachunku jednostek zastępujemy go jedynką.'
      - eq: '\left[\frac{1}{2} m v^2\right] = 1 \cdot \text{kg} \cdot \left(\frac{\text{m}}{\text{s}}\right)^2'
        op: 'Podnosimy licznik i mianownik jednostki prędkości do kwadratu'
        why: 'Kwadrat ułamka jednostek działa tak samo jak kwadrat ułamka liczbowego: $\left(\frac{\text{m}}{\text{s}}\right)^2 = \frac{\text{m}^2}{\text{s}^2}$.'
      - eq: '\left[\frac{1}{2} m v^2\right] = \frac{\text{kg} \cdot \text{m}^2}{\text{s}^2}'
        op: 'Rozbijamy $\text{m}^2$ na $\text{m} \cdot \text{m}$ i grupujemy czynnik odpowiadający niutonowi'
        why: 'Z II zasady dynamiki wiemy, że $1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$. Wyodrębnienie tego bloku pozwala przejść najpierw do niutona, a potem do dżula.'
      - eq: '\left[\frac{1}{2} m v^2\right] = \left(\frac{\text{kg} \cdot \text{m}}{\text{s}^2}\right) \cdot \text{m} = \text{N} \cdot \text{m}'
        op: 'Korzystamy z definicji dżula: $1\ \text{J} = 1\ \text{N}\cdot\text{m}$'
        why: 'Praca siły $1\ \text{N}$ na drodze $1\ \text{m}$ wynosi dokładnie $1\ \text{J}$, a energia ma tę samą jednostkę co praca.'
    final: '\left[\frac{1}{2} m v^2\right] = \text{J} = [E_k]'
  - label: 'b) sprawdzenie wzoru $T = 2\pi \sqrt{\frac{g}{l}}$'
    task: '\left[2\pi \sqrt{\frac{g}{l}}\right] = \sqrt{\frac{[g]}{[l]}}'
    steps:
      - eq: '\left[2\pi \sqrt{\frac{g}{l}}\right] = [2\pi] \cdot \sqrt{\frac{[g]}{[l]}}'
        op: 'Podstawiamy $[2\pi] = 1$, $[g] = \frac{\text{m}}{\text{s}^2}$ oraz $[l] = \text{m}$'
        why: 'Liczba $2\pi$ jest bezwymiarowa (jednostka $1$). Przyspieszenie ziemskie ma jednostkę $\frac{\text{m}}{\text{s}^2}$, a długość nici jednostkę $\text{m}$.'
      - eq: '\left[2\pi \sqrt{\frac{g}{l}}\right] = \sqrt{\frac{\text{m}/\text{s}^2}{\text{m}}}'
        op: 'Zapisujemy dzielenie ułamka przez $\text{m}$ jako mnożenie przez $\frac{1}{\text{m}}$'
        why: 'Dzielenie przez wielkość $\text{m}$ jest równoważne mnożeniu przez jej odwrotność $\frac{1}{\text{m}}$, co pozwala uporządkować ułamek piętrowy pod pierwiastkiem.'
      - eq: '\left[2\pi \sqrt{\frac{g}{l}}\right] = \sqrt{\frac{\text{m}}{\text{s}^2} \cdot \frac{1}{\text{m}}}'
        op: 'Skracamy jednostkę $\text{m}$ w liczniku i mianowniku'
        why: 'Metr dzielony przez metr daje $1$, więc pod pierwiastkiem pozostaje wyłącznie odwrotność kwadratu sekundy.'
      - eq: '\left[2\pi \sqrt{\frac{g}{l}}\right] = \sqrt{\frac{1}{\text{s}^2}}'
        op: 'Wyciągamy pierwiastek kwadratowy z licznika i mianownika'
        why: 'Czas jest wielkością dodatnią, więc $\sqrt{\text{s}^2} = \text{s}$.'
      - eq: '\left[2\pi \sqrt{\frac{g}{l}}\right] = \frac{1}{\text{s}} \neq \text{s}'
        op: 'Otrzymana jednostka to $\text{Hz}$ zamiast $\text{s}$ – sprawdzamy odwrotny ułamek: $T = 2\pi\sqrt{\frac{l}{g}}$'
        why: 'Jednostka $\frac{1}{\text{s}}$ odpowiada częstotliwości ($\text{Hz}$), a nie okresowi drgań ($\text{s}$). Odwrócenie ilorazu pod pierwiastkiem powinno odwrócić wynikową jednostkę na sekundę.'
      - eq: '\left[2\pi \sqrt{\frac{l}{g}}\right] = \sqrt{\frac{\text{m}}{\text{m}/\text{s}^2}} = \sqrt{\text{m} \cdot \frac{\text{s}^2}{\text{m}}}'
        op: 'Skracamy $\text{m}$ i wyciągamy pierwiastek z $\text{s}^2$'
        why: 'Po skróceniu metrów w liczniku i mianowniku zostaje $\sqrt{\text{s}^2}$, co dla dodatniej jednostki czasu daje dokładnie $\text{s}$.'
    final: '\left[2\pi \sqrt{\frac{l}{g}}\right] = \text{s} = [T]'
result: 'Wzór $E_k = \frac{1}{2}mv^2$ jest wymiarowo poprawny. Natomiast zapis $T = 2\pi\sqrt{\frac{g}{l}}$ jest na pewno błędny, ponieważ daje jednostkę $\text{s}^{-1}$ zamiast $\text{s}$; poprawną zależnością okresu wahadła matematycznego od długości i przyspieszenia ziemskiego jest $T = 2\pi\sqrt{\frac{l}{g}}$.'
```

### Przedrostki SI od piko do tera i przeliczanie jednostek złożonych

W badaniach fizycznych spotykamy wielkości różniące się od siebie o ponad dwadzieścia rzędów wielkości – od rozmiarów atomów i pojemności małych kondensatorów po moc elektrowni i odległości międzyplanetarne. Zamiast wypisywać ciągi zer, stosujemy **przedrostki SI**:

| Przedrostek | Symbol | Potęga $10$ | Mnożnik | Przykład fizyczny |
| --- | --- | --- | --- | --- |
| **tera** | $\text{T}$ | $10^{12}$ | $1\,000\,000\,000\,000$ | odległość Saturna od Słońca ok. $1{,}4\ \text{Tm}$ |
| **giga** | $\text{G}$ | $10^{9}$ | $1\,000\,000\,000$ | moc dużego bloku energetycznego ok. $1\ \text{GW}$ |
| **mega** | $\text{M}$ | $10^{6}$ | $1\,000\,000$ | ciśnienie w cylindrze silnika ok. $5\ \text{MPa}$ |
| **kilo** | $\text{k}$ | $10^{3}$ | $1\,000$ | wysokość Rysów nad poziomem morza ok. $2{,}5\ \text{km} = 2\,500\ \text{m}$ |
| **hekto** | $\text{h}$ | $10^{2}$ | $100$ | normalne ciśnienie atmosferyczne ok. $1\,013\ \text{hPa}$ |
| **decy** | $\text{d}$ | $10^{-1}$ | $0{,}1$ | objętość $1\ \text{dm}^3 = 1\ \text{l}$ |
| **centy** | $\text{c}$ | $10^{-2}$ | $0{,}01$ | długość zeszytu ok. $21\ \text{cm}$ |
| **mili** | $\text{m}$ | $10^{-3}$ | $0{,}001$ | czas błysku lampy ok. $1\ \text{ms}$ |
| **mikro** | $\mu$ | $10^{-6}$ | $0{,}000\,001$ | średnica krwinki czerwonej ok. $7\ \mu\text{m}$ |
| **nano** | $\text{n}$ | $10^{-9}$ | $0{,}000\,000\,001$ | długość fali światła niebieskiego ok. $450\ \text{nm}$ |
| **piko** | $\text{p}$ | $10^{-12}$ | $0{,}000\,000\,000\,001$ | promień atomu wodoru ok. $53\ \text{pm}$ |

Przy zamianie **jednostek złożonych** (takich jak $\text{km/h} \leftrightarrow \text{m/s}$ albo $\text{g/cm}^3 \leftrightarrow \text{kg/m}^3$) najbezpieczniejsza metoda polega na **osobnym podstawieniu przelicznika w liczniku i w mianowniku** oraz pamiętaniu o podnoszeniu przedrostka do tej samej potęgi, do której podniesiona jest jednostka. Zobacz, jak działa to dla gęstości:

$$
\begin{aligned}
1\ \frac{\text{g}}{\text{cm}^3} &= \frac{10^{-3}\ \text{kg}}{(10^{-2}\ \text{m})^3} = \frac{10^{-3}\ \text{kg}}{10^{-6}\ \text{m}^3} \\
&= 10^{-3 - (-6)}\ \frac{\text{kg}}{\text{m}^3} = 10^{3}\ \frac{\text{kg}}{\text{m}^3} = 1\,000\ \frac{\text{kg}}{\text{m}^3}
\end{aligned}
$$

Analogicznie dla prędkości (ponieważ $1\ \text{h} = 60 \cdot 60\ \text{s} = 3\,600\ \text{s}$):

$$
\begin{aligned}
1\ \frac{\text{km}}{\text{h}} &= \frac{1\,000\ \text{m}}{3\,600\ \text{s}} = \frac{1}{3{,}6}\ \frac{\text{m}}{\text{s}} \\
1\ \frac{\text{m}}{\text{s}} &= 3{,}6\ \frac{\text{km}}{\text{h}}
\end{aligned}
$$

Z tej równości wynika prosta zasada kontrolna: przechodząc z $\text{km/h}$ na $\text{m/s}$, dzielimy wartość liczbową przez $3{,}6$, natomiast przechodząc z $\text{m/s}$ na $\text{km/h}$, mnożymy wartość liczbową przez $3{,}6$. Z kolei zamieniając $\text{g/cm}^3$ na $\text{kg/m}^3$, zawsze mnożymy przez $1\,000$ (na przykład gęstość wody $1{,}0\ \text{g/cm}^3$ to dokładnie $1\,000\ \text{kg/m}^3$).

## Tablice fizyczne, kalkulator, szacowanie i cyfry znaczące

Na lekcjach fizyki rozszerzonej i na egzaminie maturalnym nie wkuwa się dziesiątek stałych przyrodniczych na pamięć – fizyk korzysta z **tablic fizycznych** oraz **Karty wybranych wzorów i stałych fizykochemicznych**. Z tablic odczytujemy między innymi przyspieszenie ziemskie dla Polski ($g \approx 9{,}81\ \text{m/s}^2$), gęstości substancji (np. powietrza, wody, metali), prędkość światła w próżni ($c \approx 3{,}00 \cdot 10^8\ \text{m/s}$) czy podstawowe wzory mechaniki.

```callout
kind: wskazowka
title: Kalkulator naukowy bez typowych pułapek
text: |
  Podczas rachunków z notacją wykładniczą i funkcjami trygonometrycznymi sprawdzaj trzy rzeczy:
  1. **Przycisk notacji naukowej** (`EXP`, `EE` lub `×10^x`): liczbę $3{,}0 \cdot 10^8$ wpisujemy jako `3`, przycisk `×10^x`, `8` – bez dopisywania znaku mnożenia przed potęgą. Dzięki temu kalkulator traktuje $3{,}0 \cdot 10^8$ jako jedną liczbę, nawet w mianowniku ułamka!
  2. **Nawiasy w mianowniku**: obliczając $\frac{12}{2 \cdot 3}$, wpisuj `12 / (2 * 3)`, bo `12 / 2 * 3` kalkulator policzy jako $(12 / 2) \cdot 3 = 18$.
  3. **Tryb kątów**: na ekranie kalkulatora musi widnieć oznaczenie **`DEG`** (stopnie), gdy podstawiasz kąty w stopniach (np. $\sin 30^\circ = 0{,}5$). Tryb `RAD` daje zupełnie inny wynik!
```

### Szacowanie rzędu wielkości – pierwsza obrona przed absurdem

Zanim wpiszesz liczby do kalkulatora (albo zaraz po odczytaniu wyniku), warto **oszacować rząd wielkości** wyniku, czyli najbliższą potęgę liczby $10$. Przykład klasycznego szacunku (zwanego zadaniem Fermiego): *ile razy uderzy ludzkie serce w ciągu całego życia ($80$ lat)?*

- Częstotliwość bicia serca w spoczynku to około $70$ uderzeń na minutę, czyli nieco ponad $1$ uderzenie na sekundę ($\approx 1\ \text{s}^{-1}$).
- Jeden rok ma $365 \cdot 24 \cdot 3\,600\ \text{s} \approx 3{,}15 \cdot 10^7\ \text{s} \approx 3 \cdot 10^7\ \text{s}$.
- W ciągu $80$ lat mija około $t \approx 80 \cdot 3 \cdot 10^7\ \text{s} = 2{,}4 \cdot 10^9\ \text{s}$.
- Zatem w całym życiu serce wykonuje około $N \approx f \cdot t \approx 1\ \text{s}^{-1} \cdot 2{,}4 \cdot 10^9\ \text{s} = 2{,}4 \cdot 10^9$ uderzeń (jednostki $\text{s}^{-1}$ i $\text{s}$ się skracają) – jest to **rząd wielkości $10^9$** (kilka miliardów), ponieważ $2{,}4 < \sqrt{10} \approx 3{,}16$.

Jeśli podczas rozwiązywania zadania obliczeniowego wyszłoby Ci, że masa samochodu wynosi $1{,}5\ \text{kg}$ albo że kamień spada z trzeciego piętra przez $45\ \text{s}$, szybki szacunek natychmiast alarmuje, że w rachunku zabrakło potęgi dziesiątki lub przestawiono ułamek.

### Cyfry znaczące – ile cyfr naprawdę ma sens?

Kalkulator po podzieleniu $10\ \text{m}$ przez $3\ \text{s}$ wyświetla $3{,}333333333\ \text{m/s}$. Zapisanie dziesięciu cyfr sugeruje, że wyznaczyliśmy prędkość z dokładnością do jednej miliardowej metra na sekundę – co jest nieprawdą, jeśli drogę mierzyliśmy zwykłą taśmą, a czas stoperem. Aby zapis liczb uczciwie odzwierciedlał dokładność danych, stosujemy pojęcie **cyfr znaczących**.

```callout
kind: definicja
title: Reguły zliczania cyfr znaczących
text: |
  1. **Wszystkie cyfry różne od zera** są znaczące (np. liczba $4{,}72$ ma $3$ cyfry znaczące).
  2. **Zera stojące między cyframi niezerowymi** są znaczące (np. $20{,}05$ ma $4$ cyfry znaczące).
  3. **Zera wiodące** (na początku ułamka dziesiętnego przed pierwszą cyfrą niezerową) **NIE są znaczące** – wskazują tylko położenie przecinka (np. $0{,}0045$ ma dokładnie $2$ cyfry znaczące: $4$ i $5$).
  4. **Zera końcowe po przecinku** **SĄ znaczące** – informują, że pomiar wykonano aż do tego miejsca dziesiętnego (np. $2{,}50$ ma $3$ cyfry znaczące, a $0{,}0300$ ma $3$ cyfry znaczące: $3, 0, 0$).
  5. **Zera końcowe w liczbie całkowitej bez przecinka** (np. $1500$) są wieloznaczne – aby uniknąć wątpliwości, stosujemy **notację wykładniczą**: $1{,}5 \cdot 10^3$ ($2$ cyfry znaczące), $1{,}50 \cdot 10^3$ ($3$ cyfry znaczące) albo $1{,}500 \cdot 10^3$ ($4$ cyfry znaczące).
```

```callout
kind: zapamietaj
title: Zasada zaokrąglania wyników obliczeń
text: |
  - Podczas **mnożenia i dzielenia** wielkości pomiarowych wynik końcowy zaokrąglamy do **najmniejszej liczby cyfr znaczących** występującej wśród danych wejściowych. (W krokach pośrednich zachowujemy o $1$–$2$ cyfry więcej, aby nie kumulować błędów zaokrągleń!)
  - Podczas **dodawania i odejmowania** wynik zaokrąglamy do tego samego **miejsca po przecinku**, które ma najmniej dokładny składnik (np. $12{,}4\ \text{m} + 0{,}156\ \text{m} = 12{,}556\ \text{m} \approx 12{,}6\ \text{m}$).
  - Gdy podajemy wynik **wraz z niepewnością** $(x \pm \Delta x)$, najpierw zaokrąglamy niepewność $\Delta x$ w górę do $1$ cyfry znaczącej (taki jest standard szkolny i maturalny; w opracowaniach naukowych zachowuje się czasem $2$ cyfry znaczące, gdy pierwszą cyfrą niepewności jest $1$ albo $2$), a następnie zaokrąglamy wartość $x$ dokładnie do tego samego rzędu dziesiętnego co niepewność.
```

Przed przejściem do obliczeń szacunkowych oraz opracowania serii pomiarów warto odświeżyć działania na potęgach o wykładnikach ujemnych i własności średniej arytmetycznej.

```recap
title: Narzędzia matematyczne – potęgi dziesiątki i średnia arytmetyczna
prompt: Rozwiń kartę, jeśli chcesz przypomnieć sobie własności średniej lub zapis wykładniczy.
tabs:
  - label: Średnia arytmetyczna
    text: 'Średnia arytmetyczna $n$ wyników to ich suma podzielona przez liczbę wyników: $\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}$. W serii pomiarów losowe odchylenia w górę i w dół częściowo się znoszą, dlatego średnia jest lepszym oszacowaniem wielkości niż pojedynczy pomiar.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-11
    linkLabel: 'Wróć do lekcji o średniej w statystyce'
  - label: Notacja wykładnicza i potęgi ujemne
    text: 'Każdą dodatnią liczbę można zapisać jako $a \cdot 10^k$, gdzie $1 \le a < 10$ oraz $k \in \mathbb{Z}$. Pamiętaj o regule potęgi ujemnej: $10^{-n} = \frac{1}{10^n}$ oraz $\frac{1}{10^{-n}} = 10^n$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: 'Wróć do lekcji o potęgach ujemnych'
```

Przeprowadźmy teraz pełne obliczenie szacunkowe masy powietrza w sali lekcyjnej wraz z kontrolą jednostek, cyfr znaczących i oceną fizycznego sensu otrzymanej liczby.

```derivation
title: 'Przykład 2 – Jaka jest masa powietrza w sali lekcyjnej?'
intro: 'Dane: sala lekcyjna ma kształt prostopadłościanu o wymiarach $a = 8{,}0\ \text{m}$, $b = 6{,}0\ \text{m}$, $h = 3{,}0\ \text{m}$. Z tablic fizycznych odczytujemy gęstość powietrza w temperaturze pokojowej i normalnym ciśnieniu: $\rho = 1{,}2\ \text{kg/m}^3$. Szukane: masa powietrza $m$ w sali, zapisana z zachowaniem właściwej liczby cyfr znaczących.'
idea: 'Najpierw zapisujemy wzór na masę z definicji gęstości i objętości prostopadłościanu wyłącznie na literach, sprawdzamy zgodność jednostek, a dopiero potem podstawiamy liczby i zaokrąglamy wynik do $2$ cyfr znaczących (bo tyle mają wszystkie dane wejściowe).'
task: 'm = \rho \cdot a \cdot b \cdot h'
steps:
  - eq: '\rho = \frac{m}{V} \quad \text{oraz} \quad V = a \cdot b \cdot h'
    op: 'Wyznaczamy masę $m$, mnożąc obie strony definicji gęstości przez objętość $V$'
    why: 'Gęstość to masa przypadająca na jednostkę objętości, więc masa jest iloczynem gęstości i całej objętości powietrza w sali.'
  - eq: 'm = \rho \cdot V = \rho \cdot a \cdot b \cdot h'
    op: 'Sprawdzamy jednostkę prawej strony i podstawiamy dane wraz z jednostkami'
    why: 'Zgodnie z analizą wymiarową iloczyn $\frac{\text{kg}}{\text{m}^3} \cdot \text{m} \cdot \text{m} \cdot \text{m} = \frac{\text{kg} \cdot \text{m}^3}{\text{m}^3} = \text{kg}$, więc wzór daje poprawną jednostkę masy.'
  - eq: 'm = 1{,}2\ \frac{\text{kg}}{\text{m}^3} \cdot 8{,}0\ \text{m} \cdot 6{,}0\ \text{m} \cdot 3{,}0\ \text{m}'
    op: 'Obliczamy najpierw objętość sali: $8{,}0 \cdot 6{,}0 \cdot 3{,}0 = 144$'
    why: 'Mnożenie trzech długości w metrach daje objętość $V = 144\ \text{m}^3$, a metr sześcienny skróci się z mianownikiem gęstości.'
  - eq: 'm = 1{,}2\ \frac{\text{kg}}{\text{m}^3} \cdot 144\ \text{m}^3'
    op: 'Wykonujemy mnożenie: $1{,}2 \cdot 144 = 172{,}8$'
    why: 'Obliczenie pomocnicze: $1 \cdot 144 = 144$ oraz $0{,}2 \cdot 144 = 28{,}8$, a ich suma to $172{,}8$. Jednostki $\text{m}^3$ skracają się.'
  - eq: 'm = 172{,}8\ \text{kg}'
    op: 'Zaokrąglamy wynik do $2$ cyfr znaczących i zapisujemy w notacji wykładniczej'
    why: 'Wszystkie dane ($8{,}0$, $6{,}0$, $3{,}0$, $1{,}2$) mają po $2$ cyfry znaczące, więc wynik również musi mieć $2$ cyfry znaczące. Cyfra trzecia wynosi $2 < 5$, dlatego zaokrąglamy w dół do $1{,}7 \cdot 10^2\ \text{kg}$.'
final: 'm \approx 1{,}7 \cdot 10^2\ \text{kg}'
result: 'Powietrze wypełniające zwykłą klasę ma masę około $170\ \text{kg}$ – tyle co dwoje dorosłych ludzi! Analiza sensu potwierdza poprawność wyniku: $1\ \text{m}^3$ powietrza ma masę nieco ponad $1\ \text{kg}$, a objętość sali to blisko półtorej setki metrów sześciennych.'
```

## Planowanie doświadczenia, bezpieczeństwo i niepewność pomiarowa

Fizyka jest nauką doświadczalną: każde prawo przyrody musi przejść sprawdzian w laboratorium. Profesjonalny opis i plan doświadczenia zawsze zawiera pięć elementów:

1. **Cel i hipoteza badawcza** – konkretne, sprawdzalne przypuszczenie (np. *okres drgań wahadła matematycznego rośnie wraz z jego długością, a przy małych kątach wychylenia nie zależy ani od masy ciężarka, ani od kąta wychylenia*).
2. **Układ zmiennych** – wyraźne rozróżnienie **zmiennej niezależnej** (którą celowo zmieniamy, np. długości nici $l$), **zmiennej zależnej** (którą mierzymy, np. okresu drgań $T$) oraz **zmiennych kontrolowanych** (które utrzymujemy stałe, np. małego kąta wychylenia i masy ciężarka).
3. **Dobór przyrządów i ich rozdzielczość** – dla każdego przyrządu podajemy jego rolę oraz **rozdzielczość** (najmniejszą działkę skali przyrządu lub zadaną dokładność odczytu $\Delta x_{\text{prz}}$, na przykład $1\ \text{mm}$ na linijce lub $0{,}01\ \text{s}$ na stoperze elektronicznym). Rozdzielczość wyznacza dolną granicę niepewności pojedynczego odczytu.
4. **Kluczowe kroki procedury** – zapisane tak jednoznacznie, aby inny zespół mógł powtórzyć badanie w takich samych warunkach i uzyskać porównywalne dane.
5. **Zasady bezpieczeństwa (BHP)** – dostosowane do używanej aparatury.

```callout
kind: doswiadczenie
title: Zasady bezpieczeństwa (BHP) podczas pomiarów i doświadczeń fizycznych
text: |
  Przed rozpoczęciem każdego doświadczenia w pracowni fizycznej sprawdź cztery obszary bezpieczeństwa:
  - **Układy mechaniczne (ciężarki, sprężyny, równia pochyła):** ustawiaj statyw na stabilnym podłożu i obciążaj go równomiernie; nie stawaj pod wiszącymi odważnikami; nie rozciągaj sprężyn ani gumek ponad ich zakres sprężysty, aby uniknąć zerwania i urazu oczu.
  - **Lasery i źródła silnego światła:** nigdy nie patrz bezpośrednio w wiązkę lasera ani w jej odbicie od gładkich powierzchni; wiązkę prowadź na wysokości poniżej linii wzroku i zawsze kończ ją na matowym ekranie.
  - **Źródła ciepła i naczynia szklane:** używaj uchwytów izolowanych termicznie przy gorących przedmiotach, trzymaj materiały łatwopalne z dala od palników i grzałek, a pęknięte szkło natychmiast wycofaj z użycia.
  - **Obwody elektryczne:** montuj i modyfikuj układ wyłącznie przy wyłączonym zasilaczu, pracuj suchymi dłońmi, używaj niskich napięć bezpiecznych i przed włączeniem zasilania sprawdź poprawność połączeń (zwłaszcza amperomierza i woltomierza).
```

### Średnia arytmetyczna i ocena niepewności w serii pomiarów

Gdy mierzymy tę samą wielkość $x$ kilkukrotnie w identycznych warunkach, otrzymujemy serię wyników $x_1, x_2, \dots, x_n$. Różnice między nimi wynikają z **niepewności losowej** (np. zmiennego czasu reakcji przy obsłudze stopera, drobnych drgań powietrza czy nieidealnego ustawienia oka przy podziałce). Z tej serii odrzucamy wyłącznie wyraźne **błędy grube** (np. przypadkowe wciśnięcie stopera w połowie wahnięcia), natomiast osobno musimy pilnować, aby uniknąć **błędów systematycznych** (np. niewyzerowanej wagi lub krzywo przyłożonej linijki), których samo uśrednianie nie usuwa.

Za najlepszą wartość mierzonej wielkości przyjmujemy **średnią arytmetyczną**:

$$
\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}
$$

Do oszacowania niepewności pomiarowej $\Delta x$ w warunkach szkolnych stosujemy dwie proste, czytelne miary rozrzutu:

- **maksymalne odchylenie od średniej**:

$$
\Delta x_{\max} = \max\left(\lvert x_1 - \bar{x} \rvert,\; \lvert x_2 - \bar{x} \rvert,\; \dots,\; \lvert x_n - \bar{x} \rvert\right)
$$

- **połowę rozstępu** (połowę różnicy między wynikiem największym a najmniejszym):

$$
\Delta x_{\text{roz}} = \frac{x_{\max} - x_{\min}}{2}
$$

Otrzymany rozrzut zawsze porównujemy z **rozdzielczością (dokładnością) przyrządu** $\Delta x_{\text{prz}}$. Jeśli wszystkie odczyty wyszły jednakowe (rozrzut wynosi zero), nie oznacza to zerowej niepewności – wtedy za niepewność przyjmujemy co najmniej dokładność przyrządu $\Delta x_{\text{prz}}$. W ogólności przyjmujemy większą z wartości: rozrzut pomiarów albo dokładność przyrządu.

```callout
kind: wskazowka
title: Trik z pomiarem wielokrotności – jak dziesięciokrotnie zmniejszyć niepewność
text: |
  Ludzki czas reakcji podczas wciskania stopera wynosi około $0{,}1\ \text{s}$–$0{,}2\ \text{s}$. Jeśli mierzysz okres pojedynczego drgania wahadła ($T \approx 2\ \text{s}$), błąd refleksu daje ogromną niepewność rzędu $0{,}15\ \text{s}$.

  Gdy jednak zmierzysz łączny czas **$N = 10$ pełnych drgań** ($t_{10}$) i podzielisz wynik przez $10$, to błąd pojedynczego wciśnięcia stopera na starcie i na mecie również podzieli się przez $10$:

  $$
  T = \frac{t_{10}}{10} \quad \Longrightarrow \quad \Delta T = \frac{\Delta t_{10}}{10}
  $$

  Dzięki temu bez zmiany przyrządu zmniejszasz niepewność pomiaru okresu **dziesięciokrotnie**! Tę samą zasadę stosuje się przy pomiarze grubości jednej kartki papieru (mierzymy ryzę $500$ kartek i dzielimy przez $500$).
```

Przetestuj teraz na interaktywnej symulacji, jak liczba powtórzeń, ludzki refleks oraz pomiar dziesięciu drgań wpływają na średnią i szerokość przedziału niepewności.

```scene
model: fizyka/rozrzut
title: Seria pomiarów, średnia i połowa rozstępu
caption: Każda kulka to jeden wynik pomiaru okresu wahadła stoperem. Wahadło w modelu ma okres 2,00 s – w prawdziwym doświadczeniu tej wartości nie znamy. Pomyłki palca są losowane (zawsze tak samo), błędu systematycznego model nie ma.
height: 480
controls:
  - { id: pomiary, label: Liczba pomiarów, type: slider, min: 1, max: 60, step: 1, value: 5 }
  - { id: reakcja, label: Niedokładność refleksu, type: slider, min: 0.02, max: 0.2, step: 0.01, value: 0.08, unit: s }
  - { id: dziesiec, label: Mierzę 10 drgań i dzielę przez 10, type: toggle, value: false }
  - { id: srednia, label: Pokaż średnią, type: toggle, value: true }
steps:
  - title: Jeden pomiar
    text: 'Pierwszy pomiar okresu daje $1{,}90\ \text{s}$. Z jednego wyniku nie wiadomo, czy to za dużo, czy za mało – ani o ile.'
    focus: wyniki
    state: { pomiary: 1, reakcja: 0.08, dziesiec: false, srednia: false }
  - title: Seria pięciu pomiarów
    text: 'Pięć prób: $1{,}90$; $1{,}99$; $2{,}13$; $2{,}20$; $2{,}03\ \text{s}$. Każdy wynik jest trochę inny – to **rozrzut losowy** (refleks palca raz spóźnia się bardziej, raz mniej).'
    focus: wyniki
    state: { pomiary: 5 }
  - title: Średnia
    text: 'Średnia: $\bar{T} = \frac{10{,}25\ \text{s}}{5} = 2{,}05\ \text{s}$. Żółty znacznik pokazuje ją na osi.'
    focus: srednia
    state: { pomiary: 5, srednia: true }
  - title: Połowa rozstępu
    text: 'Różowa klamra sięga od $1{,}90$ do $2{,}20\ \text{s}$. Połowa rozstępu: $\Delta T = \frac{2{,}20 - 1{,}90}{2} = 0{,}15\ \text{s}$. Maksymalne odchylenie od średniej daje tu to samo: $\lvert 1{,}90 - 2{,}05 \rvert = \lvert 2{,}20 - 2{,}05 \rvert = 0{,}15\ \text{s}$.'
    focus: rozrzut
  - title: Spójny zapis wyniku
    text: 'Niepewność zaokrąglamy w górę do jednej cyfry znaczącej: $0{,}15 \to 0{,}2\ \text{s}$. Średnią – do tego samego miejsca: $2{,}05 \to 2{,}1\ \text{s}$. Wynik: $T = (2{,}1 \pm 0{,}2)\ \text{s}$, czyli od $1{,}9$ do $2{,}3\ \text{s}$. Niebieska linia (prawdziwe $2{,}00\ \text{s}$) leży w tym przedziale.'
  - title: Więcej pomiarów
    text: 'Dziesięć prób: średnia $2{,}03\ \text{s}$, klamra od $1{,}88$ do $2{,}20\ \text{s}$, więc $\Delta T = 0{,}16 \to 0{,}2\ \text{s}$ i $T = (2{,}0 \pm 0{,}2)\ \text{s}$. Maksymalne odchylenie od średniej jest trochę większe ($2{,}20 - 2{,}03 = 0{,}17\ \text{s}$), ale po zaokrągleniu w górę też daje $0{,}2\ \text{s}$. Klamra się nie skurczyła, za to średnia leży bliżej prawdziwej wartości – losowe pomyłki w górę i w dół częściowo się znoszą.'
    state: { pomiary: 10 }
  - title: Trik z dziesięcioma drganiami
    text: 'Mierzymy czas **10 drgań** i dzielimy przez 10. Pięć wyników: od $1{,}99$ do $2{,}02\ \text{s}$, średnia $2{,}00\ \text{s}$. $\Delta T = 0{,}015 \to 0{,}02\ \text{s}$, więc $T = (2{,}00 \pm 0{,}02)\ \text{s}$ – dziesięć razy dokładniej, jak w ramce wyżej.'
    focus: wyniki
    state: { pomiary: 5, dziesiec: true }
  - title: Twoja kolej
    text: 'Gorszy refleks: pięć wyników od $1{,}81$ do $2{,}37\ \text{s}$, średnia $2{,}09\ \text{s}$. Policz połowę rozstępu, zaokrąglij i zapisz wynik. (Odpowiedź: $\Delta T = 0{,}28 \to 0{,}3\ \text{s}$, $T = (2{,}1 \pm 0{,}3)\ \text{s}$ – przedział jest szerszy, wiemy mniej.)'
    state: { pomiary: 5, reakcja: 0.15, dziesiec: false }
parts:
  - id: wahadlo
    name: Wahadło
    text: 'Wahadło o długości ok. 99 cm i okresie 2,00 s. Jego okres mierzymy stoperem.'
  - id: wyniki
    name: Wyniki pomiarów
    text: 'Każda kulka to jeden wynik (stoper pokazuje setne części sekundy). Kulki zielone leżą blisko 2,00 s, różowe – daleko.'
  - id: os
    name: Oś czasu
    text: Wyniki od 1,60 s do 2,40 s, najmniejsza kreska to 0,01 s.
  - id: srednia
    name: Średnia
    text: 'Suma wyników podzielona przez ich liczbę – w zapisie wyniku to wartość $\bar{x}$.'
  - id: rozrzut
    name: Rozstęp
    text: 'Od najmniejszego do największego wyniku. Połowa tej odległości to prosta miara niepewności: $\Delta x = \frac{x_{\max} - x_{\min}}{2}$.'
  - id: wartosc
    name: Prawdziwa wartość
    text: Okres wahadła w modelu (2,00 s). W prawdziwym badaniu jej nie znamy – sprawdzamy tylko, czy wynik jest z nią zgodny w granicach niepewności.
```

Przejdźmy teraz krok po kroku przez pełne opracowanie serii pięciu pomiarów laboratoryjnych okresu wahadła.

```derivation
title: 'Przykład 3 – Opracowanie serii pięciu pomiarów okresu wahadła'
intro: 'Dane: podczas pięciu powtórzeń pomiaru okresu drgań wahadła (wyznaczanego z czasu $10$ drgań stoperem o rozdzielczości $\Delta t_{\text{prz}} = 0{,}1\ \text{s}$, więc rozdzielczość wyznaczenia pojedynczego okresu wynosi $\Delta T_{\text{prz}} = \frac{0{,}1\ \text{s}}{10} = 0{,}01\ \text{s}$) uzyskano wyniki: $T_1 = 1{,}40\ \text{s}$, $T_2 = 1{,}44\ \text{s}$, $T_3 = 1{,}39\ \text{s}$, $T_4 = 1{,}45\ \text{s}$, $T_5 = 1{,}42\ \text{s}$. Szukane: średnia arytmetyczna $\bar{T}$, maksymalne odchylenie od średniej $\Delta T_{\max}$ oraz poprawny zapis wyniku końcowego.'
idea: 'Najpierw obliczamy średnią arytmetyczną wszystkich pięciu prób, potem wyznaczamy odległość każdego wyniku od średniej, porównujemy największe odchylenie z rozdzielczością wyznaczenia okresu i zapisujemy wynik wraz z niepewnością do tego samego rzędu dziesiętnego.'
parts:
  - label: 'a) średnia arytmetyczna $\bar{T}$'
    task: '\bar{T} = \frac{T_1 + T_2 + T_3 + T_4 + T_5}{5}'
    steps:
      - eq: '\bar{T} = \frac{1{,}40\ \text{s} + 1{,}44\ \text{s} + 1{,}39\ \text{s} + 1{,}45\ \text{s} + 1{,}42\ \text{s}}{5}'
        op: 'Dodajemy wszystkie pięć wartości w liczniku'
        why: 'Wszystkie pomiary są wyrażone w sekundach, więc sumujemy wartości liczbowe: $1{,}40 + 1{,}44 = 2{,}84$, dalej $2{,}84 + 1{,}39 = 4{,}23$, następnie $4{,}23 + 1{,}45 = 5{,}68$, a $5{,}68 + 1{,}42 = 7{,}10$.'
      - eq: '\bar{T} = \frac{7{,}10\ \text{s}}{5}'
        op: 'Dzielimy sumę przez liczbę pomiarów $n = 5$'
        why: 'Podzielenie $7{,}10$ przez $5$ daje dokładnie $1{,}42$; jednostka pozostaje sekundą.'
    final: '\bar{T} = 1{,}42\ \text{s}'
  - label: 'b) maksymalne odchylenie $\Delta T_{\max}$ i zapis końcowy'
    task: '\Delta T_{\max} = \max \lvert T_i - \bar{T} \rvert'
    steps:
      - eq: '\begin{gathered} \lvert 1{,}40 - 1{,}42 \rvert = 0{,}02\ \text{s}, \quad \lvert 1{,}44 - 1{,}42 \rvert = 0{,}02\ \text{s} \\ \lvert 1{,}39 - 1{,}42 \rvert = 0{,}03\ \text{s}, \quad \lvert 1{,}45 - 1{,}42 \rvert = 0{,}03\ \text{s} \\ \lvert 1{,}42 - 1{,}42 \rvert = 0{,}00\ \text{s} \end{gathered}'
        op: 'Wybieramy największą z pięciu wartości bezwzględnych odchyleń'
        why: 'Wartość bezwzględna daje nieujemną odległość od średniej, a wybór największego odchylenia zapewnia, że przedział $(\bar{T} - \Delta T,\; \bar{T} + \Delta T)$ obejmie wszystkie pomiary serii.'
      - eq: '\Delta T_{\max} = 0{,}03\ \text{s}'
        op: 'Porównujemy rozrzut z rozdzielczością $\Delta T_{\text{prz}} = 0{,}01\ \text{s}$'
        why: 'Ponieważ $0{,}03\ \text{s} > 0{,}01\ \text{s}$, o dokładności decyduje rozrzut losowy serii pomiarów, więc przyjmujemy $\Delta T = 0{,}03\ \text{s}$.'
      - eq: '\begin{gathered} \Delta T_{\max} = 0{,}03\ \text{s} > \Delta T_{\text{prz}} = 0{,}01\ \text{s} \\ \bar{T} = 1{,}42\ \text{s}, \quad \Delta T = 0{,}03\ \text{s} \end{gathered}'
        op: 'Sprawdzamy zgodność rzędów dziesiętnych i łączymy zapis w nawiasie z jednostką'
        why: 'Niepewność $\Delta T = 0{,}03\ \text{s}$ ma $1$ cyfrę znaczącą na pozycji setnych części sekundy, a średnia $\bar{T} = 1{,}42\ \text{s}$ jest zapisana dokładnie do setnych części sekundy – oba zapisy są ze sobą spójne.'
    final: 'T = (1{,}42 \pm 0{,}03)\ \text{s}'
result: 'Okres badanego wahadła wynosi $T = (1{,}42 \pm 0{,}03)\ \text{s}$, co oznacza przedział zgodności od $1{,}39\ \text{s}$ do $1{,}45\ \text{s}$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Jednostka ciśnienia w układzie SI i gęstość rtęci'
prompt: 'a) Wyraź jednostkę ciśnienia $1\ \text{Pa}$ za pomocą jednostek podstawowych układu SI, korzystając ze wzorów $p = \frac{F}{S}$ oraz $F = m \cdot a$. b) Przelicz gęstość rtęci $\rho = 13{,}6\ \text{g/cm}^3$ na $\text{kg/m}^3$ i zapisz wynik w notacji wykładniczej z zachowaniem właściwej liczby cyfr znaczących.'
hint: 'W podpunkcie a) wstaw najpierw $1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$ do definicji paskala i skróć metry. W podpunkcie b) zamień osobno $1\ \text{g} = 10^{-3}\ \text{kg}$ w liczniku oraz $1\ \text{cm}^3 = (10^{-2}\ \text{m})^3 = 10^{-6}\ \text{m}^3$ w mianowniku.'
idea: 'W podpunkcie a) sprowadzamy jednostkę pochodną do iloczynu i ilorazu $\text{kg}$, $\text{m}$ oraz $\text{s}$. W podpunkcie b) przeliczamy osobno jednostkę masy i jednostkę objętości, pilnując trzeciej potęgi przedrostka centy oraz $3$ cyfr znaczących.'
parts:
  - label: 'a) $1\ \text{Pa}$ w jednostkach podstawowych SI'
    task: '1\ \text{Pa} = \frac{1\ \text{N}}{1\ \text{m}^2}'
    steps:
      - eq: '1\ \text{Pa} = \frac{1\ \text{N}}{1\ \text{m}^2}'
        op: 'Podstawiamy definicję niutona: $1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$'
        why: 'Z II zasady dynamiki siła ma jednostkę $\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$, a pole powierzchni wyrażamy w $\text{m}^2$.'
      - eq: '1\ \text{Pa} = \frac{1\ \text{kg}\cdot\text{m}/\text{s}^2}{1\ \text{m}^2}'
        op: 'Zapisujemy dzielenie ułamka przez $\text{m}^2$ jako mnożenie przez $\frac{1}{\text{m}^2}$'
        why: 'Dzielenie przez $\text{m}^2$ przenosi jednostkę powierzchni do mianownika obok $\text{s}^2$.'
      - eq: '1\ \text{Pa} = \frac{1\ \text{kg}\cdot\text{m}}{\text{s}^2 \cdot \text{m}^2}'
        op: 'Skracamy $\text{m}$ w liczniku z jednym czynnikiem $\text{m}$ w mianowniku'
        why: 'Ponieważ $\text{m}^2 = \text{m} \cdot \text{m}$, po skróceniu jednego metra w mianowniku pozostaje $\text{m} \cdot \text{s}^2$.'
    final: '1\ \text{Pa} = 1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}'
  - label: 'b) gęstość rtęci $\rho = 13{,}6\ \text{g/cm}^3$ w $\text{kg/m}^3$'
    task: '\rho = 13{,}6\ \frac{\text{g}}{\text{cm}^3}'
    steps:
      - eq: '\rho = 13{,}6\ \frac{\text{g}}{\text{cm}^3}'
        op: 'Zamieniamy osobno gram na kilogram i centymetr na metr'
        why: 'Jeden gram to $10^{-3}\ \text{kg}$, a jeden centymetr to $10^{-2}\ \text{m}$.'
      - eq: '\rho = 13{,}6 \cdot \frac{10^{-3}\ \text{kg}}{(10^{-2}\ \text{m})^3}'
        op: 'Podnosimy mianownik do trzeciej potęgi: $(10^{-2}\ \text{m})^3 = 10^{-6}\ \text{m}^3$'
        why: 'Przy objętości potęgujemy zarówno liczbę $10^{-2}$, jak i jednostkę $\text{m}$: $(10^{-2})^3 = 10^{-2 \cdot 3} = 10^{-6}$.'
      - eq: '\rho = 13{,}6 \cdot \frac{10^{-3}}{10^{-6}}\ \frac{\text{kg}}{\text{m}^3}'
        op: 'Dzielimy potęgi dziesiątki: odejmujemy wykładniki $-3 - (-6) = 3$'
        why: 'Korzystamy z prawa dzielenia potęg o tej samej podstawie: $\frac{10^a}{10^b} = 10^{a-b}$, więc $\frac{10^{-3}}{10^{-6}} = 10^{3} = 1\,000$.'
      - eq: '\rho = 13{,}6 \cdot 10^3\ \frac{\text{kg}}{\text{m}^3}'
        op: 'Zapisujemy $13{,}6 = 1{,}36 \cdot 10^1$ i łączymy potęgi dziesiątki'
        why: 'W notacji wykładniczej współczynnik przed potęgą $10$ musi spełniać warunek $1 \le a < 10$. Zapis $1{,}36 \cdot 10^4$ jednoznacznie zachowuje dokładnie $3$ cyfry znaczące z danej wejściowej.'
    final: '\rho = 1{,}36 \cdot 10^4\ \frac{\text{kg}}{\text{m}^3}'
result: 'Jeden paskal to $1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}$, a gęstość rtęci wynosi $1{,}36 \cdot 10^4\ \text{kg/m}^3$ (czyli $13\,600\ \text{kg/m}^3$ – prawie czternaście razy więcej niż gęstość wody).'
```

```reveal
title: 'Zadanie 2: Cyfry znaczące i szacowanie rzędu wielkości'
prompt: 'Stalowy walec ma objętość $V = 24\ \text{cm}^3$, a gęstość stali odczytana z tablic wynosi $\rho = 7{,}85\ \text{g/cm}^3$. a) Oblicz masę jednego walca w kilogramach i zapisz wynik z właściwą liczbą cyfr znaczących. b) Oszacuj rząd wielkości masy jednego miliona ($10^6$) takich walców.'
hint: 'Najpierw użyj wzoru $m = \rho \cdot V$ (zauważ, że $\text{cm}^3$ skraca się bezpośrednio, dając gramy), potem zamień gramy na kilogramy ($1\ \text{g} = 10^{-3}\ \text{kg}$) i policz, ile cyfr znaczących ma mniej dokładna z dwóch danych.'
idea: 'Obliczamy masę z definicji gęstości $m = \rho \cdot V$, zamieniamy jednostkę na kilogramy i zaokrąglamy do $2$ cyfr znaczących (tyle ma objętość $24\ \text{cm}^3$). Następnie mnożymy wynik przez $10^6$, aby wyznaczyć rząd wielkości.'
parts:
  - label: 'a) masa jednego walca w kilogramach'
    task: 'm = \rho \cdot V'
    steps:
      - eq: 'm = 7{,}85\ \frac{\text{g}}{\text{cm}^3} \cdot 24\ \text{cm}^3'
        op: 'Skracamy $\text{cm}^3$ i mnożymy wartości liczbowe: $7{,}85 \cdot 24$'
        why: 'Obie wielkości zawierają $\text{cm}^3$, więc jednostka objętości skraca się bezpośrednio i otrzymujemy masę w gramach. Obliczenie: $7{,}85 \cdot 20 = 157$, $7{,}85 \cdot 4 = 31{,}4$, razem $188{,}4$.'
      - eq: 'm = 188{,}4\ \text{g}'
        op: 'Zamieniamy gramy na kilogramy, mnożąc przez $10^{-3}$ (przesuwamy przecinek o $3$ miejsca w lewo)'
        why: 'Jeden kilogram to $1\,000\ \text{g}$, więc $1\ \text{g} = 10^{-3}\ \text{kg}$.'
      - eq: 'm = 0{,}1884\ \text{kg}'
        op: 'Zaokrąglamy wynik do $2$ cyfr znaczących'
        why: 'Gęstość $7{,}85\ \text{g/cm}^3$ ma $3$ cyfry znaczące, ale objętość $24\ \text{cm}^3$ ma tylko $2$ cyfry znaczące. Przy mnożeniu decyduje mniejsza liczba cyfr znaczących. Zero wiodące w $0{,}1884$ nie jest znaczące, więc zaokrąglamy do setnych części kilograma (trzecia cyfra znacząca to $8 \ge 5$, więc zaokrąglamy w górę).'
    final: 'm \approx 0{,}19\ \text{kg}'
  - label: 'b) rząd wielkości masy $N = 10^6$ walców'
    task: 'M = N \cdot m'
    steps:
      - eq: 'M = 10^6 \cdot 0{,}19\ \text{kg}'
        op: 'Zapisujemy $0{,}19 = 1{,}9 \cdot 10^{-1}$ i dodajemy wykładniki potęg dziesiątki'
        why: 'Zapis wykładniczy natychmiast odsłania potęgę dziesiątki: $10^6 \cdot 10^{-1} = 10^{6 - 1} = 10^5$.'
      - eq: 'M = 1{,}9 \cdot 10^5\ \text{kg}'
        op: 'Oceniamy najbliższą potęgę dziesiątki (ponieważ $1{,}9 < \sqrt{10} \approx 3{,}16$)'
        why: 'Granica między rzędem $10^5$ a $10^6$ w skali logarytmicznej leży w okolicach $\sqrt{10} \cdot 10^5 \approx 3{,}16 \cdot 10^5$. Ponieważ $1{,}9 < 3{,}16$ (także bez wcześniejszego zaokrąglenia masy byłoby $1{,}88 \cdot 10^5$), masa leży zdecydowanie bliżej $10^5\ \text{kg}$ niż $10^6\ \text{kg}$.'
    final: 'M \sim 10^5\ \text{kg}'
result: 'Jeden stalowy walec ma masę $m \approx 0{,}19\ \text{kg}$, natomiast milion takich walców ma masę około $1{,}9 \cdot 10^5\ \text{kg}$ ($190$ ton), czyli rzędu $10^5\ \text{kg}$ – tyle co ciężki skład kolejowy.'
```

```reveal
title: 'Zadanie 3: Seria pomiarów długości stołu laboratoryjnego'
prompt: 'Długość stołu laboratoryjnego zmierzono czterokrotnie taśmą mierniczą o rozdzielczości $\Delta l_{\text{prz}} = 1\ \text{mm} = 0{,}001\ \text{m}$. Otrzymano następujące wyniki: $l_1 = 1{,}204\ \text{m}$, $l_2 = 1{,}208\ \text{m}$, $l_3 = 1{,}202\ \text{m}$, $l_4 = 1{,}206\ \text{m}$. Wyznacz średnią arytmetyczną $\bar{l}$, maksymalne odchylenie od średniej $\Delta l_{\max}$ oraz zapisz wynik końcowy w spójnej postaci wraz z niepewnością i jednostką.'
hint: 'Dodaj cztery długości i podziel sumę przez $4$. Następnie od każdego z czterech wyników odejmij średnią i weź wartość bezwzględną; największa z nich to $\Delta l_{\max}$. Na koniec sprawdź, czy $\Delta l_{\max}$ jest większe od rozdzielczości taśmy ($0{,}001\ \text{m}$).'
idea: 'Wyznaczamy średnią arytmetyczną z czterech prób, sprawdzamy maksymalne odchylenie od średniej, porównujemy je z rozdzielczością taśmy mierniczej i zapisujemy wynik w postaci $l = (\bar{l} \pm \Delta l)\ \text{m}$.'
parts:
  - label: 'a) średnia arytmetyczna $\bar{l}$'
    task: '\bar{l} = \frac{l_1 + l_2 + l_3 + l_4}{4}'
    steps:
      - eq: '\bar{l} = \frac{1{,}204\ \text{m} + 1{,}208\ \text{m} + 1{,}202\ \text{m} + 1{,}206\ \text{m}}{4}'
        op: 'Sumujemy cztery zmierzone długości w liczniku'
        why: 'Wygodnie połączyć liczby w pary: $1{,}204 + 1{,}206 = 2{,}410$ oraz $1{,}208 + 1{,}202 = 2{,}410$; razem $4{,}820\ \text{m}$.'
      - eq: '\bar{l} = \frac{4{,}820\ \text{m}}{4}'
        op: 'Dzielimy sumę przez $4$'
        why: 'Dzielimy $4{,}820$ na $4$ równe części i otrzymujemy $1{,}205\ \text{m}$ (zachowujemy trzecie miejsce po przecinku, zgodne z dokładnością pomiarów).'
    final: '\bar{l} = 1{,}205\ \text{m}'
  - label: 'b) niepewność $\Delta l_{\max}$ i zapis końcowy'
    task: '\Delta l_{\max} = \max \lvert l_i - \bar{l} \rvert'
    steps:
      - eq: '\begin{gathered} \lvert 1{,}204 - 1{,}205 \rvert = 0{,}001\ \text{m} \\ \lvert 1{,}208 - 1{,}205 \rvert = 0{,}003\ \text{m} \\ \lvert 1{,}202 - 1{,}205 \rvert = 0{,}003\ \text{m} \\ \lvert 1{,}206 - 1{,}205 \rvert = 0{,}001\ \text{m} \end{gathered}'
        op: 'Wskazujemy największe odchylenie od średniej'
        why: 'Największa odległość pomiaru od średniej wynosi $0{,}003\ \text{m}$ (czyli $3\ \text{mm}$).'
      - eq: '\Delta l_{\max} = 0{,}003\ \text{m} > \Delta l_{\text{prz}} = 0{,}001\ \text{m}'
        op: 'Przyjmujemy $\Delta l = 0{,}003\ \text{m}$ i sprawdzamy zgodność miejsc po przecinku'
        why: 'Rozrzut pomiarów przewyższa rozdzielczość taśmy, więc ten rozrzut wyznacza niepewność. Zarówno $\bar{l} = 1{,}205\ \text{m}$, jak i $\Delta l = 0{,}003\ \text{m}$ kończą się na tysięcznych częściach metra.'
    final: 'l = (1{,}205 \pm 0{,}003)\ \text{m}'
result: 'Długość stołu wynosi $l = (1{,}205 \pm 0{,}003)\ \text{m}$ – mieści się w przedziale od $1{,}202\ \text{m}$ do $1{,}208\ \text{m}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się – jednostki SI, cyfry znaczące i niepewność
questions:
  - question: 'Który zapis poprawnie wyraża jednostkę mocy $1\ \text{W}$ (wat) wyłącznie przez jednostki podstawowe układu SI?'
    options:
      - text: '$1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}$'
        feedback: 'Wyrażenie $1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}$ to jednostka pracy i energii – jeden dżul ($1\ \text{J}$). Moc to praca podzielona przez czas, więc w mianowniku musi pojawić się jeszcze jedna sekunda.'
      - text: '$1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}$'
        correct: true
      - text: '$1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^3}$'
        feedback: 'Brakuje kwadratu przy metrze: $1\ \text{J} = 1\ \text{N}\cdot\text{m} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}$, a dopiero potem dzielimy przez sekundę.'
      - text: '$1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}$'
        feedback: 'Wyrażenie $1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}$ to jednostka ciśnienia – jeden paskal ($1\ \text{Pa} = \text{N}/\text{m}^2$), a nie jednostka mocy.'
    explanation: |
      Z definicji mocy $P = \frac{W}{t}$ oraz pracy $W = F \cdot s$ i siły $F = m \cdot a$:

      $$
      1\ \text{W} = \frac{1\ \text{J}}{1\ \text{s}} = \frac{1\ \text{N}\cdot\text{m}}{1\ \text{s}} = \frac{1\ \text{kg}\cdot\text{m}^2}{\text{s}^2 \cdot \text{s}} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}
      $$
  - question: 'Ile cyfr znaczących zawiera poprawnie zapisany wynik pomiaru długości $d = 0{,}04050\ \text{m}$?'
    options:
      - text: '$2$ cyfry znaczące'
        feedback: 'Cyframi znaczącymi nie są wyłącznie cyfry różne od zera – zera między cyframi niezerowymi oraz zera końcowe po przecinku również są znaczące.'
      - text: '$3$ cyfry znaczące'
        feedback: 'Pominięto ostatnie zero po piątce. Końcowe zero stojące po przecinku jest znaczące, bo mówi o dokładności przyrządu.'
      - text: '$4$ cyfry znaczące'
        correct: true
      - text: '$6$ cyfr znaczących'
        feedback: 'Dwa pierwsze zera w zapisie $0{,}04050$ są zerami wiodącymi – wskazują wyłącznie rząd wielkości (położenie przecinka) i nie liczą się jako cyfry znaczące.'
    explanation: |
      W liczbie $0{,}04050$ pierwsze dwa zera są zerami wiodącymi (nieznaczącymi). Pozostałe cztery cyfry – kolejno $4$, $0$ (między niezerowymi), $5$ oraz $0$ (końcowe po przecinku) – są cyframi znaczącymi. W notacji wykładniczej pokazuje to zapis $4{,}050 \cdot 10^{-2}\ \text{m}$.
  - question: 'Z serii pomiarów czasu spadku kulki obliczono średnią $\bar{t} = 3{,}478\ \text{s}$ oraz oszacowano niepewność $\Delta t = 0{,}042\ \text{s}$. Jak należy poprawnie zapisać wynik końcowy po zaokrągleniu niepewności w górę do jednej cyfry znaczącej?'
    options:
      - text: '$t = (3{,}48 \pm 0{,}05)\ \text{s}$'
        correct: true
      - text: '$t = (3{,}478 \pm 0{,}05)\ \text{s}$'
        feedback: 'Średnia jest zapisana do tysięcznych części sekundy, a niepewność do setnych – rzędy dziesiętne obu liczb muszą być jednakowe.'
      - text: '$t = (3{,}48 \pm 0{,}04)\ \text{s}$'
        feedback: 'Niepewność pomiarową zaokrąglamy zawsze w górę (aby nie zaniżyć przedziału niepewności): $0{,}042\ \text{s} \to 0{,}05\ \text{s}$, a nie w dół do $0{,}04\ \text{s}$.'
      - text: '$t = (3{,}5 \pm 0{,}05)\ \text{s}$'
        feedback: 'Średnia została zaokrąglona zbyt mocno (do dziesiątych zamiast do setnych części sekundy), przez co stracono jedną sensowną cyfrę wyniku.'
    explanation: |
      Niepewność $\Delta t = 0{,}042\ \text{s}$ zaokrąglamy w górę do jednej cyfry znaczącej: $\Delta t = 0{,}05\ \text{s}$ (miejsce setnych). Następnie średnią $\bar{t} = 3{,}478\ \text{s}$ zaokrąglamy według zwykłych reguł do tego samego miejsca setnych: $3{,}48\ \text{s}$. Otrzymujemy $t = (3{,}48 \pm 0{,}05)\ \text{s}$.
  - question: 'Który z poniższych kandydatów na wzór na drogę $s$ w ruchu z przyspieszeniem $a$, prędkością początkową $v_0$ i czasem $t$ jest na pewno błędny na podstawie analizy wymiarowej?'
    options:
      - text: '$s = v_0 t + \frac{1}{2} a t^2$'
        feedback: 'Oba składniki mają jednostkę metra: $\frac{\text{m}}{\text{s}}\cdot\text{s} = \text{m}$ oraz $\frac{\text{m}}{\text{s}^2}\cdot\text{s}^2 = \text{m}$. Ten wzór jest wymiarowo poprawny.'
      - text: '$s = \frac{v_0^2}{2a}$'
        feedback: 'Sprawdźmy jednostki: $\frac{(\text{m/s})^2}{\text{m/s}^2} = \frac{\text{m}^2/\text{s}^2}{\text{m}/\text{s}^2} = \text{m}$. Jednostka jest poprawna (to wzór na drogę hamowania).'
      - text: '$s = 3 v_0 t + 4 a t^2$'
        feedback: 'Choć współczynniki liczbowe $3$ i $4$ są fizycznie niepoprawne, analiza wymiarowa tego nie wykryje – oba wyrazy mają nadal jednostkę metra.'
      - text: '$s = v_0 t + \frac{1}{2} a t^3$'
        correct: true
    explanation: |
      Sprawdzamy jednostkę drugiego składnika wyrażenia $v_0 t + \frac{1}{2} a t^3$:

      $$
      \left[\frac{1}{2} a t^3\right] = \frac{\text{m}}{\text{s}^2} \cdot \text{s}^3 = \text{m}\cdot\text{s} \neq \text{m}
      $$

      Nie wolno dodawać wielkości wyrażonych w metrach do wielkości wyrażonych w metrosekundach, więc ten wzór jest na pewno błędny.
  - question: 'Dlaczego przy wyznaczaniu okresu drgań wahadła ręcznym stoperem mierzymy łączny czas $20$ pełnych drgań i dzielimy wynik przez $20$, zamiast mierzyć czas jednego drgania?'
    options:
      - text: 'Ponieważ pojedyncze drganie wahadła ma mniejszy okres niż dwadzieścia drgań.'
        feedback: 'Okres każdego pojedynczego drgania (przy małym tłumieniu) jest jednakowy – nie zależy od tego, ile drgań liczymy.'
      - text: 'Ponieważ niepewność związana z ludzkim czasem reakcji przy włączaniu i wyłączaniu stopera dzieli się przez $20$, więc niepewność pojedynczego okresu maleje dwudziestokrotnie.'
        correct: true
      - text: 'Ponieważ w ten sposób całkowicie eliminujemy ewentualny błąd systematyczny źle skalibrowanego stopera.'
        feedback: 'Jeśli stoper spieszy się o stały procent (np. o $2\%$), to pomiar $20$ drgań również będzie zawyżony o $2\%$ – ta metoda redukuje wpływ błędu start–stop, a nie błędu kalibracji zegara.'
      - text: 'Ponieważ stoper elektroniczny nie potrafi zmierzyć czasu krótszego niż $10\ \text{s}$.'
        feedback: 'Stoper bez trudu mierzy czasy poniżej jednej sekundy z rozdzielczością $0{,}01\ \text{s}$; ograniczeniem jest refleks osoby obsługującej stoper.'
    explanation: |
      Jeśli czas $20$ drgań $t_{20}$ mierzymy z niepewnością refleksu $\Delta t$, to okres jednego drgania wynosi $T = \frac{t_{20}}{20}$, a jego niepewność $\Delta T = \frac{\Delta t}{20}$. Jedna pomyłka palca na początku i na końcu serii rozkłada się równomiernie na dwadzieścia okresów.
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Siedem jednostek podstawowych SI** ($\text{m}, \text{kg}, \text{s}, \text{A}, \text{K}, \text{mol}, \text{cd}$) pozwala wyrazić każdą jednostkę pochodną (np. $1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$, $1\ \text{J} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}$, $1\ \text{W} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}$, $1\ \text{Pa} = 1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}$), a **analiza wymiarowa** natychmiast wykrywa równania niezgodne wymiarowo.
  - **Szacowanie rzędu wielkości** chroni przed grubymi pomyłkami rachunkowymi, a **reguły cyfr znaczących** (zera wiodące się nie liczą, zera końcowe po przecinku się liczą) zapobiegają zapisywaniu fałszywej dokładności z kalkulatora.
  - **Poprawne doświadczenie** wymaga jasnej hipotezy, rozróżnienia zmiennej niezależnej, zależnej i kontrolowanych, uwzględnienia rozdzielczości przyrządów oraz przestrzegania zasad bezpieczeństwa (BHP).
  - **Wynik serii pomiarów powtarzanych** zapisujemy jako $x = (\bar{x} \pm \Delta x)\ \text{jednostka}$, gdzie niepewność $\Delta x$ zaokrąglamy w górę (zwykle do jednej cyfry znaczącej), a średnią $\bar{x}$ dopasowujemy do tego samego rzędu dziesiętnego.
```
