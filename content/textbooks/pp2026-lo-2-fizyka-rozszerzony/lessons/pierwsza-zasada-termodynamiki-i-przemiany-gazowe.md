---
title: 'Pierwsza zasada termodynamiki, ciepło molowe i cztery przemiany gazowe'
requirements: ["VI.2", "VI.3", "VI.8", "VI.11", "VI.13"]
minutes: 50
status: recenzja
goals:
  - zastosujesz pierwszą zasadę termodynamiki $\Delta U = Q + W$ z bezbłędną konwencją znaków dla ciepła $Q$, pracy sił zewnętrznych $W$ oraz pracy gazu $W_{\text{gazu}} = -W$,
  - wyznaczysz pracę gazu jako pole pod wykresem zależności $p(V)$ oraz zinterpretujesz jej znak przy rozprężaniu i sprężaniu,
  - porównasz cztery podstawowe przemiany gazu doskonałego (izochoryczną, izobaryczną, izotermiczną i adiabatyczną) na wykresach $p(V)$, $p(T)$ i $V(T)$,
  - wyprowadzisz związek Mayera $C_p - C_V = R$ z pierwszej zasady termodynamiki i obliczysz $\Delta U$, $W_{\text{gazu}}$ oraz $Q$ w przemianach jedno- i wieloetapowych.
keywords: [pierwsza zasada termodynamiki, konwencja znaków, praca gazu, pole pod wykresem p(V), przemiana izochoryczna, przemiana izobaryczna, przemiana izotermiczna, przemiana adiabatyczna, ciepło molowe, związek Mayera]
---

## Dlaczego pompka rowerowa parzy dłonie, a dezodorant w aerozolu jest lodowaty?

Podczas szybkiego pompowania koła rowerowego końcówka pompki robi się gorąca, mimo że w pobliżu nie ma żadnego płomienia ani grzałki. Z kolei gdy naciskasz zawór dezodorantu albo puszki ze sprężonym powietrzem do czyszczenia elektroniki, wylatujący strumień gazu oraz sama puszka stają się zaskakująco zimne – mimo że w pokoju panuje $22\ ^\circ\text{C}$.

Oba zjawiska opisuje ta sama uniwersalna zasada zachowania energii w świecie ciepła i gazów – **pierwsza zasada termodynamiki**. Gdy wciskasz tłok pompki, wykonujesz nad powietrzem pracę mechaniczną: poruszający się tłok odbija uderzające cząsteczki jak rakieta tenisowa piłeczkę, zwiększając ich prędkość i energię wewnętrzną gazu. Gdy natomiast gaz w aerozolu gwałtownie się rozpręża, sam wykonuje pracę wypychania otoczenia **kosztem własnej energii wewnętrznej**, dlatego jego temperatura natychmiast spada! W tej lekcji zapiszemy to prawo ze ścisłą konwencją znaków i przeanalizujemy cztery klasyczne przemiany gazowe.

```recap
title: Zanim zaczniesz – odśwież równanie Clapeyrona, energię wewnętrzną i pole pod wykresem
prompt: Pierwsza zasada termodynamiki łączy bezpośrednio równanie Clapeyrona z klasycznym wyznaczaniem pracy jako pola pod wykresem. Rozwiń kartę, jeśli chcesz szybko odświeżyć te pojęcia.
tabs:
  - label: Równanie Clapeyrona i energia U
    text: 'Stan $n$ moli gazu doskonałego opisuje $pV = nRT$ ($R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$). Energia wewnętrzna gazu jednoatomowego wynosi $U = \frac{3}{2}nRT = \frac{3}{2}pV$, a jej zmiana dla stałej liczby moli zależy wyłącznie od zmiany temperatury $\Delta T$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/gaz-doskonaly-teoria-kinetyczna-i-rownanie-clapeyrona
    linkLabel: Otwórz lekcję o równaniu Clapeyrona
  - label: Praca jako pole pod wykresem
    text: 'Gdy siła zmienia się wraz z położeniem $x$, praca mechaniczna jest równa polu figury pod wykresem $F(x)$ (np. polu prostokąta lub trapezu). W termodynamice rolę siły i przesunięcia przejmują ciśnienie $p$ i zmiana objętości $\Delta V$!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy jako polu pod wykresem
  - label: Dwa sposoby zmiany energii wewnętrznej
    text: 'Energię wewnętrzną $U$ układu można zmienić przez przekaz ciepła $Q$ (wskutek różnicy temperatur) albo przez wykonanie pracy mechanicznej $W$. Dla gazu oba sposoby podnoszą temperaturę dokładnie tak samo.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/rozszerzalnosc-cieplna-energia-wewnetrzna-i-bilans-cieplny
    linkLabel: Otwórz lekcję o energii wewnętrznej i bilansie cieplnym
```

## Pierwsza zasada termodynamiki i żelazna konwencja znaków

Sprawdź najpierw w poniższej symulacji, dlaczego dwa zupełnie różne działania – grzanie płomieniem przy zablokowanym tłoku oraz wciskanie tłoka bez płomienia – prowadzą dokładnie do tego samego wzrostu temperatury i energii wewnętrznej gazu.

```scene
experiment: 'Sprawdź, jak można zwiększyć energię wewnętrzną przez pracę i przez przepływ ciepła. Którędy energia wchodzi do układu?'
model: fizyka/praca-i-cieplo
title: Ciepło i praca – dwie drogi do tej samej energii
caption: 'Dwa jednakowe cylindry z tą samą ilością powietrza o temperaturze $20\ ^\circ\text{C}$. Lewe powietrze dostaje energię jako ciepło od gorącego dna, prawe – jako pracę siły, która wciska tłok. Kropki to cząsteczki powietrza; jest ich tylko kilkanaście, ruch jest spowolniony, a różnice szybkości narysowano z przesadą.'
height: 480
start: steps
markers: false
params: { energia: 0, odtwarzaj: false }
controls:
  - { id: energia, label: Dostarczona energia, type: slider, min: 0, max: 10, step: 0.5, value: 0, unit: J }
  - { id: odtwarzaj, label: Ruch cząsteczek bez przerwy, type: toggle, value: false }
steps:
  - title: Dwa jednakowe cylindry
    text: 'W obu cylindrach jest tyle samo powietrza o temperaturze $20\ ^\circ\text{C}$. Kropki to cząsteczki powietrza, a ogonek pokazuje drogę z ostatniej chwili – im dłuższy, tym szybciej leci cząsteczka.'
    state: { energia: 0 }
  - title: 'Sposób pierwszy: ciepło'
    text: 'W lewym cylindrze tłok jest zablokowany, a pod dnem pali się płomień. Gorące dno przekazuje powietrzu $5\ \text{J}$ energii w postaci **ciepła**. Cząsteczki poruszają się szybciej, a temperatura rośnie do $48\ ^\circ\text{C}$.'
    state: { energia: 5 }
  - title: 'Sposób drugi: praca'
    text: 'W prawym cylindrze nie ma płomienia. Siła wciska tłok i ściska powietrze – wykonuje nad nim **pracę** równą $5\ \text{J}$. Poruszający się tłok odbija uderzające w niego cząsteczki tak, że odlatują szybciej. Temperatura rośnie tak samo – do $48\ ^\circ\text{C}$.'
    state: { energia: 5 }
  - title: Ten sam skutek
    text: 'Dwa razy więcej energii – i w obu cylindrach ta sama, wyższa temperatura: $76\ ^\circ\text{C}$. Energia wewnętrzna obu porcji powietrza wzrosła o $10\ \text{J}$, niezależnie od tego, czy dostały ją jako ciepło, czy jako pracę.'
    state: { energia: 10 }
  - title: Twoja kolej
    text: 'Ustaw suwak na dowolną wartość. Czy patrząc tylko na cząsteczki w jednym cylindrze, da się rozpoznać, w jaki sposób powietrze dostało energię? Który cylinder przypomina pompkę rowerową?'
    state: { energia: 2 }
parts:
  - id: gaz-cieplo
    name: Powietrze ogrzewane
    text: 'Tłok jest zablokowany, więc nic nie wykonuje pracy. Energia dopływa jako ciepło od gorącego dna.'
  - id: gaz-praca
    name: Powietrze ściskane
    text: 'Nie ma płomienia. Energia dopływa jako praca siły, która przesuwa tłok i ściska powietrze.'
  - id: plomien
    name: Płomień
    text: 'Ogrzewa dno cylindra. Gorące dno przekazuje energię cząsteczkom powietrza w postaci ciepła.'
  - id: tlok
    name: Tłok
    text: 'W lewym cylindrze zablokowany, w prawym wciskany siłą. Przesuwający się tłok odbija cząsteczki tak, że odlatują szybciej.'
  - id: bilans
    name: Temperatura i energia wewnętrzna
    text: 'W obu cylindrach rosną tak samo, gdy dostarczono tyle samo energii.'
```

W polskiej fizyce szkolnej i na maturze obowiązuje jedna, kryształowo przejrzysta konwencja zapisu I zasady termodynamiki – z punktu widzenia **konta energetycznego samego gazu**: wszystko, co *wpływa* do gazu, ma znak plus; wszystko, co *wypływa* z gazu, ma znak minus!

```callout
kind: definicja
title: Pierwsza zasada termodynamiki i konwencja znaków
text: |
  Zmiana energii wewnętrznej $\Delta U = U_2 - U_1$ zamkniętego układu termodynamicznego (np. porcji gazu w cylindrze) jest równa sumie ciepła $Q$ dostarczonego układowi z otoczenia oraz pracy $W$ wykonanej nad układem przez siły zewnętrzne:

  $$
  \Delta U = Q + W
  $$

  **Jednolita konwencja znaków (perspektywa konta energetycznego gazu):**
  - **$Q > 0$** – gaz **pobiera** ciepło z otoczenia (wpływ na konto gazu); **$Q < 0$** – gaz **oddaje** ciepło otoczeniu (wypływ z konta gazu).
  - **$W > 0$** – siły zewnętrzne wykonują pracę **nad gazem**, czyli **sprężają** go ($\Delta V < 0$, wpływ energii na konto gazu).
  - **$W < 0$** – gaz **rozpręża się** ($\Delta V > 0$) i to sam gaz wykonuje dodatnią pracę nad otoczeniem: $W_{\text{gazu}} = -W > 0$ (wypływ energii z konta gazu).

  Korzystając z $W = -W_{\text{gazu}}$, pierwszą zasadę termodynamiki można zawsze zapisać równoważnie w dwóch postaciach:

  $$
  \Delta U = Q + W = Q - W_{\text{gazu}} \qquad \Longleftrightarrow \qquad Q = \Delta U + W_{\text{gazu}}
  $$

  Zapis $Q = \Delta U + W_{\text{gazu}}$ ma znakomitą intuicję: dostarczone ciepło $Q$ rozdziela się na dwa cele – na wzrost energii wewnętrznej gazu $\Delta U$ oraz na wykonanie przez gaz pracy $W_{\text{gazu}}$ przeciwko otoczeniu!
```

## Praca gazu jako pole pod wykresem p(V)

Wyobraź sobie gaz doskonały zamknięty w cylindrze o polu przekroju poprzecznego $S$, przykrytym ruchomym tłokiem poruszającym się bez tarcia. Gaz napiera na tłok od wewnątrz siłą parcia o wartości $F = p \cdot S$. Jeśli gaz rozpręża się powoli (kwazistatycznie, tak że w całej objętości cylindra ciśnienie $p$ jest wyrównane) pod **stałym ciśnieniem $p$** i przesuwa tłok na zewnątrz o odcinek $\Delta x > 0$, to praca wykonana **przez gaz** wynosi:

$$
W_{\text{gazu}} = F \cdot \Delta x = (p \cdot S) \cdot \Delta x = p \cdot (S\,\Delta x) = p\,\Delta V
$$

gdzie $\Delta V = V_2 - V_1 = S\,\Delta x$ to przyrost objętości gazu. Jednostka zgadza się idealnie: $\text{Pa}\cdot\text{m}^3 = \frac{\text{N}}{\text{m}^2}\cdot\text{m}^3 = \text{N}\cdot\text{m} = \text{J}$.

A co w sytuacji, gdy ciśnienie gazu **zmienia się** podczas przemiany? Dokładnie tak jak przy sile zmiennej na wykresie $F(x)$ z mechaniki: dzielimy całą zmianę objętości od $V_1$ do $V_2$ na bardzo wiele wąskich pasków $\Delta V_i$, na których ciśnienie $p_i$ jest niemal stałe. Suma pól tych pasków daje ścisłą regułę geometryczną:

- **Wartość bezwzględna pracy gazu $|W_{\text{gazu}}| = |W|$ jest równa polu powierzchni figury między krzywą przemiany na wykresie $p(V)$ a osią objętości $V$.**
- **Znak pracy odczytujesz ze zwrotu strzałki przemiany względem osi $V$:**
  * strzałka w **prawo** (rozprężanie, $V_2 > V_1$, $\Delta V > 0$): gaz wypycha tłok $\implies W_{\text{gazu}} = +\text{Pole} > 0$, natomiast praca sił zewnętrznych $W = -\text{Pole} < 0$;
  * strzałka w **lewo** (sprężanie, $V_2 < V_1$, $\Delta V < 0$): tłok ściska gaz $\implies W_{\text{gazu}} = -\text{Pole} < 0$, natomiast praca sił zewnętrznych $W = +\text{Pole} > 0$;
  * odcinek **pionowy** ($V = \text{const}$, $\Delta V = 0$): pole pod pionową kreską wynosi zero $\implies W_{\text{gazu}} = W = 0$!

```callout
kind: uwaga
title: Energia wewnętrzna U to funkcja stanu, a ciepło Q i praca W zależą od DROGI przemiany!
text: |
  Jeśli przeprowadzisz gaz ze stanu $A$ do stanu $B$ dwiema różnymi drogami na wykresie $p(V)$, to zmiana energii wewnętrznej $\Delta U = U_B - U_A$ będzie na obu drogach **dokładnie taka sama** (bo zależy wyłącznie od $T_A$ i $T_B$). Natomiast pole pod wykresem (praca $W_{\text{gazu}}$) oraz wymienione ciepło $Q = \Delta U + W_{\text{gazu}}$ będą na każdej z tych dróg **inne**! Właśnie na tej różnicy opiera się działanie wszystkich silników cieplnych!
```

## Ciepło molowe C_V i C_p oraz związek Mayera C_p − C_V = R

Wyobraź sobie dwa identyczne naczynia zawierające po $1\ \text{mol}$ tego samego gazu w temperaturze $20\ ^\circ\text{C}$:
- w pierwszym naczyniu tłok jest **zablokowany** ($V = \text{const}$),
- w drugim tłok może **swobodnie się unosić** pod stałym ciśnieniem atmosferycznym ($p = \text{const}$).

Chcemy ogrzać oba gazy o tę samą wartość $\Delta T = 1\ \text{K}$. Który gaz będzie potrzebował więcej ciepła?
- W naczyniu z zablokowanym tłokiem gaz nie wykonuje żadnej pracy ($W_{\text{gazu}} = 0$), więc **100% dostarczonego ciepła** zamienia się w przyrost energii wewnętrznej $\Delta U$.
- W naczyniu ze swobodnym tłokiem gaz podczas ogrzewania rozszerza się i **musi dodatkowo wypchnąć tłok do góry**, wykonując pracę $W_{\text{gazu}} = p\Delta V > 0$. Dlatego aby osiągnąć ten sam wzrost temperatury $\Delta T$ (ten sam $\Delta U$), musimy dostarczyć **więcej ciepła** – dokładnie o wartość wykonanej pracy!

```callout
kind: definicja
title: Ciepło molowe C_V i C_p oraz związek Mayera
text: |
  **Ciepłem molowym** $C$ nazywamy ilość ciepła potrzebną do ogrzania $1\ \text{mola}$ gazu o $1\ \text{K}$ w ściśle określonej przemianie (jednostka SI: $\text{J/(mol}\cdot\text{K)}$):

  - **w przemianie izochorycznej ($V = \text{const}$):**
  $$
  Q_V = n C_V \Delta T
  $$
  - **w przemianie izobarycznej ($p = \text{const}$):**
  $$
  Q_p = n C_p \Delta T
  $$

  Ponieważ dla gazu doskonałego energia wewnętrzna zależy wyłącznie od temperatury, a przy $V = \text{const}$ zachodzi $W = 0 \implies \Delta U = Q_V$, wzór

  $$
  \Delta U = n C_V \Delta T
  $$

  jest **PRAWDZIWY W KAŻDEJ PRZEMIANIE** gazu doskonałego (izobarycznej, izochorycznej, adiabatycznej i dowolnej innej!), nie tylko w izochorycznej!

  **Wyprowadzenie związku Mayera ($C_p - C_V = R$):**
  Zapiszmy I zasadę termodynamiki $Q = \Delta U + W_{\text{gazu}}$ dla ogrzewania izobarycznego ($p = \text{const}$) o $\Delta T$:
  - dostarczone ciepło: $Q_p = n C_p \Delta T$,
  - zmiana energii wewnętrznej: $\Delta U = n C_V \Delta T$,
  - praca wykonana przez gaz: $W_{\text{gazu}} = p\Delta V = p(V_2 - V_1) = nRT_2 - nRT_1 = n R \Delta T$.

  Podstawiając do $Q_p = \Delta U + W_{\text{gazu}}$:

  $$
  n C_p \Delta T = n C_V \Delta T + n R \Delta T
  $$

  Dzieląc obie strony przez $n\Delta T \neq 0$, otrzymujemy **związek Mayera**:

  $$
  C_p = C_V + R \qquad \Longleftrightarrow \qquad C_p - C_V = R
  $$

  **Wartości dla gazów doskonałych (z teorii kinetycznej):**
  - **gaz jednoatomowy** ($\text{He}, \text{Ne}, \text{Ar}$): $C_V = \frac{3}{2} R$, $\quad C_p = \frac{5}{2} R$,
  - **gaz dwuatomowy** ($\text{H}_2, \text{N}_2, \text{O}_2$, powietrze w temp. pokojowej): $C_V = \frac{5}{2} R$, $\quad C_p = \frac{7}{2} R$.
```

Fizyczny sens stałej gazowej $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$ staje się teraz zupełnie przejrzysty: $R$ to dokładnie **praca, jaką wykonuje $1\ \text{mol}$ dowolnego gazu doskonałego, gdy ogrzejemy go izobarycznie o $1\ \text{K}$**!

```recap
title: Wyłączanie wspólnego czynnika i wykresy prostej oraz hiperboli
prompt: Przed analizą czterech przemian gazowych na wykresach $p(V)$, $p(T)$ i $V(T)$ odśwież sobie równanie prostej przechodzącej przez początek układu oraz wykres odwrotnej proporcjonalności (hiperboli).
tabs:
  - label: Funkcja odwrotnej proporcjonalności (hiperbola)
    text: 'Gdy iloczyn dwóch dodatnich zmiennych jest stały ($p \cdot V = \text{const} = a$), wówczas $p(V) = \frac{a}{V}$. Wykresem tej zależności w pierwszej ćwiartce jest **hiperbola** zbliżająca się do obu osi. Im większa stała $a = nRT$ (wyższa temperatura!), tym wyżej i dalej od początku układu leży hiperbola (izoterma).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-odwrotna-proporcjonalnosc
    linkLabel: Otwórz lekcję o funkcji odwrotnej proporcjonalności
  - label: Prosta przez początek układu współrzędnych
    text: 'Zależności $p = \left(\frac{nR}{V}\right) T$ (dla $V = \text{const}$) oraz $V = \left(\frac{nR}{p}\right) T$ (dla $p = \text{const}$) to funkcje liniowe $y = a \cdot x$! Ich wykresami są półproste, których przedłużenia przechodzą dokładnie przez punkt $(0, 0)$ (zero kelwinów!). Im mniejsze $V$, tym większe nachylenie izochory na wykresie $p(T)$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej i współczynniku kierunkowym
```

## Cztery fundamentalne przemiany gazu doskonałego

Każdą z czterech przemian gazowych (dla stałej liczby moli $n = \text{const}$) można natychmiast zrozumieć, łącząc dwa równania: równanie Clapeyrona $pV = nRT$ oraz I zasadę termodynamiki $\Delta U = Q + W$ (czyli $Q = \Delta U + W_{\text{gazu}}$).

| Przemiana | Warunek stały | Związek parametrów | Praca $W_{\text{gazu}} = -W$ | Zmiana $\Delta U$ | I zasada termodynamiki | Wykres $p(V)$ / $p(T)$ / $V(T)$ |
| --- | --- | --- | --- | --- | --- | --- |
| **Izochoryczna** | $V = \text{const}$ | $\frac{p}{T} = \text{const}$ | $W_{\text{gazu}} = W = 0$ | $\Delta U = n C_V \Delta T$ | $Q = \Delta U = n C_V \Delta T$ | pionowa / prosta przez $(0,0)$ / pozioma |
| **Izobaryczna** | $p = \text{const}$ | $\frac{V}{T} = \text{const}$ | $W_{\text{gazu}} = p\Delta V = nR\Delta T$ | $\Delta U = n C_V \Delta T$ | $Q = n C_p \Delta T = \Delta U + p\Delta V$ | pozioma / pozioma / prosta przez $(0,0)$ |
| **Izotermiczna** | $T = \text{const}$ | $p V = \text{const}$ | $|W_{\text{gazu}}| = \text{pole pod hiperbolą}$ | $\Delta U = 0$ | $Q = W_{\text{gazu}} = -W$ | hiperbola / pionowa / pionowa |
| **Adiabatyczna** | $Q = 0$ | $p V^\kappa = \text{const}$ ($\kappa = \frac{C_p}{C_V} > 1$) | $W_{\text{gazu}} = -\Delta U$ | $\Delta U = n C_V \Delta T = W$ | $\Delta U = W = -W_{\text{gazu}}$ | na $p(V)$ krzywa bardziej stroma niż izoterma |

### Dlaczego adiabata na wykresie p(V) jest bardziej stroma od izotermy?

Porównaj dwa sposoby rozprężania tej samej porcji gazu ze stanu początkowego $(p_1, V_1, T_1)$ do większej objętości $V_2$:
1. **Rozprężanie izotermiczne ($T = \text{const}$):** gaz jest w kontakcie z ciepłym otoczeniem i na bieżąco pobiera ciepło ($Q = W_{\text{gazu}} > 0$), aby jego temperatura się nie obniżyła. Ciśnienie maleje odwrotnie proporcjonalnie do objętości ($p \propto \frac{1}{V}$).
2. **Rozprężanie adiabatyczne ($Q = 0$):** cylinder ma izolowane ścianki albo rozprężanie jest tak gwałtowne (jak w aerozolu lub cylindrze silnika!), że ciepło nie zdąży dopłynąć z zewnątrz. Gaz wykonuje pracę $W_{\text{gazu}} > 0$ kosztem własnej energii wewnętrznej ($\Delta U = -W_{\text{gazu}} < 0$), więc jego **temperatura $T$ spada**! Ponieważ $p = \frac{nRT}{V}$, ciśnienie spada teraz z **dwóch powodów jednocześnie**: rośnie mianownik $V$ i maleje licznik $T$! Dlatego na wykresie $p(V)$ adiabata opada w dół **stromiej** niż izoterma (a przy sprężaniu rośnie ku górze stromiej niż izoterma, bo gaz się nagrzewa!).

```recap
title: Wyłączanie czynnika przed nawias i ilorazy w przykładach z przemian
prompt: W poniższych przykładach liczymy bezwymiarowe udziały (np. jaką część ciepła stanowi praca gazu) przez skracanie $nR\Delta T$. Rozwiń kartę, jeśli chcesz odświeżyć operacje na wyrażeniach algebraicznych.
tabs:
  - label: Wyłączanie wspólnego czynnika
    text: 'Gdy w liczniku i mianowniku występuje ten sam niezerowy czynnik (np. $nR\Delta T$ lub $p_0 V_0$), po wyłączeniu przed nawias skraca się on całkowicie: $\frac{nR\Delta T}{\frac{5}{2} nR\Delta T} = \frac{1}{5/2} = \frac{2}{5} = 40\%$!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Otwórz lekcję o wyrażeniach algebraicznych
  - label: Przekształcanie wzorów i ułamków piętrowych
    text: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność: $\frac{1}{7/2} = \frac{2}{7}$ oraz $\frac{3/2}{5/2} = \frac{3}{5}$. Ta prostota sprawia, że ułamki energii w przemianach izobarycznych nie zależą ani od liczby moli, ani od przyrostu temperatury!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz lekcję o przekształcaniu wzorów
```

### Przykład 1: Pełna analiza izobarycznego ogrzewania gazu jednoatomowego

```derivation
prediction:
  question: 'Przy ogrzewaniu pod stałym ciśnieniem tłok się wysuwa. Który bilans da przyrost energii wewnętrznej, jeśli $W_g$ to praca wykonana przez gaz?'
  choices:
    - label: '$\Delta U=Q-W_g$'
      spoken: 'Zmiana energii wewnętrznej równa ciepłu minus praca gazu'
      correct: true
      feedback: 'Część dostarczonego ciepła opuszcza gaz jako praca. Pole pod izobarą daje $W_g=p\Delta V$. W zapisie $\Delta U=Q+W$ praca nad gazem ma przeciwny znak.'
    - label: '$\Delta U=Q+W_g$'
      spoken: 'Zmiana energii wewnętrznej równa ciepłu plus praca gazu'
      correct: false
      feedback: 'Wyobraź sobie, że tłok podnosi ciężar. Energia ciężaru rośnie kosztem energii gazu. Ustal, kto wykonuje pracę, zanim wpiszesz znak.'
title: 'Przykład 1: Izobaryczne ogrzewanie helu – podział dostarczonego ciepła na ΔU i pracę gazu'
intro: 'W cylindrze pod ruchomym tłokiem znajduje się $n = 2{,}0\ \text{mol}$ helu (gaz doskonały jednoatomowy, $C_V = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$). Gaz ogrzano pod stałym ciśnieniem o $\Delta T = 100\ \text{K}$. Oblicz: a) przyrost energii wewnętrznej $\Delta U$, b) pracę wykonaną przez gaz $W_{\text{gazu}}$ oraz pracę sił zewnętrznych $W$, c) pobrane ciepło $Q$ oraz ułamek (procent) pobranego ciepła zamieniony na pracę gazu.'
parts:
  - label: 'a) Przyrost energii wewnętrznej ΔU'
    task: '\begin{gathered}n = 2{,}0\ \text{mol},\; \Delta T = 100\ \text{K}, \\ C_V = \frac{3}{2}R \implies \Delta U =\;?\end{gathered}'
    idea: 'Zmiana energii wewnętrznej gazu doskonałego w KAŻDEJ przemianie (także izobarycznej!) wynosi $\Delta U = n C_V \Delta T = \frac{3}{2} n R \Delta T$.'
    steps:
      - eq: '\Delta U = n C_V \Delta T = \frac{3}{2} n R \Delta T'
        op: 'Sprawdzamy jednostki i podstawiamy $n = 2{,}0\ \text{mol}$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$ oraz $\Delta T = 100\ \text{K}$'
        why: 'Kontrola jednostek: $\text{mol}\cdot\frac{\text{J}}{\text{mol}\cdot\text{K}}\cdot\text{K} = \text{J}$.'
      - eq: '\Delta U = \frac{3}{2} \cdot 2{,}0\ \text{mol} \cdot 8{,}31\ \text{J/(mol}\cdot\text{K)} \cdot 100\ \text{K}'
        op: 'Skracamy $2{,}0$ z mianownikiem $2$ i mnożymy $3 \cdot 8{,}31 \cdot 100 = 3 \cdot 831 = 2493\ \text{J}$'
        why: 'Temperatura wzrosła ($\Delta T > 0$), więc energia wewnętrzna wzrosła ($\Delta U > 0$).'
    final: '\Delta U = +2493\ \text{J} \approx +2{,}49\ \text{kJ}'
  - label: 'b) Praca gazu W_gazu i praca sił zewnętrznych W'
    task: '\begin{gathered}p = \text{const},\; n = 2{,}0\ \text{mol}, \\ \Delta T = 100\ \text{K} \implies W_{\text{gazu}},\; W =\;?\end{gathered}'
    idea: 'W przemianie izobarycznej $W_{\text{gazu}} = p\Delta V = n R \Delta T$. Ponieważ gaz się rozszerza ($\Delta V > 0$), praca gazu jest dodatnia ($W_{\text{gazu}} > 0$), a praca sił zewnętrznych $W = -W_{\text{gazu}}$ jest ujemna!'
    steps:
      - eq: 'W_{\text{gazu}} = p \Delta V = n R \Delta T'
        op: 'Podstawiamy $n = 2{,}0\ \text{mol}$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$ oraz $\Delta T = 100\ \text{K}$'
        why: 'Nie musimy znać osobno $p$ ani $\Delta V$, ponieważ z równania Clapeyrona przy stałym $p$ mamy dokładnie $p\Delta V = nR\Delta T$.'
      - eq: 'W_{\text{gazu}} = 2{,}0\ \text{mol} \cdot 8{,}31\ \text{J/(mol}\cdot\text{K)} \cdot 100\ \text{K}'
        op: 'Mnożymy czynniki ($W_{\text{gazu}} = +1662\ \text{J}$) i wyznaczamy pracę sił zewnętrznych $W = -W_{\text{gazu}}$'
        why: 'Rozróżnienie $W_{\text{gazu}} = +1662\ \text{J}$ (praca wykonana PRZEZ gaz) i $W = -1662\ \text{J}$ (praca sił ZEWNĘTRZNYCH nad gazem) chroni przed błędem znaku w I zasadzie.'
    final: 'W_{\text{gazu}} = +1662\ \text{J}, \quad W = -1662\ \text{J}'
  - label: 'c) Pobrane ciepło Q i udział pracy w dostarczonym cieple'
    task: '\Delta U = 2493\ \text{J},\; W_{\text{gazu}} = 1662\ \text{J} \implies Q,\; \frac{W_{\text{gazu}}}{Q} =\;?'
    idea: 'Z pierwszej zasady termodynamiki $Q = \Delta U - W = \Delta U + W_{\text{gazu}}$ (oraz niezależne sprawdzenie z $Q = n C_p \Delta T = \frac{5}{2} n R \Delta T$). Następnie dzielimy $W_{\text{gazu}}$ przez $Q$ na literach!'
    steps:
      - eq: '\begin{gathered}Q = \Delta U + W_{\text{gazu}} = 2493\ \text{J} + 1662\ \text{J} = +4155\ \text{J} \\ \text{Sprawdzenie: } Q = \frac{5}{2} n R \Delta T = 2{,}5 \cdot 1662\ \text{J} = 4155\ \text{J}\end{gathered}'
        op: 'Obliczamy stosunek $\frac{W_{\text{gazu}}}{Q}$ na literach, skracając wspólny czynnik $n R \Delta T$'
        why: 'Zapis na literach ujawnia uniwersalną stałą właściwość każdego gazu doskonałego jednoatomowego.'
      - eq: '\frac{W_{\text{gazu}}}{Q} = \frac{n R \Delta T}{\frac{5}{2} n R \Delta T} = \frac{2}{5}'
        op: 'Zamieniamy ułamek $\frac{2}{5}$ na procent ($0{,}40 = 40\%$)'
        why: 'Dokładnie $40\%$ ciepła idzie na pracę wypychania tłoka, a pozostałe $\frac{3}{5} = 60\%$ na wzrost energii wewnętrznej!'
    final: 'Q = +4155\ \text{J} \approx +4{,}16\ \text{kJ}, \quad \frac{W_{\text{gazu}}}{Q} = \frac{2}{5} = 40\%'
result: 'Podczas izobarycznego ogrzewania dowolnego gazu doskonałego jednoatomowego zawsze dokładnie $60\%$ pobranego ciepła zwiększa jego energię wewnętrzną ($\Delta U = 2{,}49\ \text{kJ}$), a dokładnie $40\%$ zamienia się w pracę rozprężania ($W_{\text{gazu}} = 1{,}66\ \text{kJ}$).'
```

### Przykład 2: Gaz dwuatomowy i różnica ciepła w przemianie izobarycznej oraz izochorycznej

```derivation
title: 'Przykład 2: Ogrzewanie azotu (gaz dwuatomowy) izobarycznie i izochorycznie'
intro: 'Mamy $n = 4{,}0\ \text{mol}$ azotu ($\text{N}_2$, gaz doskonały dwuatomowy w temperaturze pokojowej, $C_V = \frac{5}{2}R$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$). Oblicz: a) ciepło molowe $C_p$ azotu ze związku Mayera, b) ciepło $Q_V$ potrzebne do izochorycznego ogrzania tej porcji azotu o $\Delta T = 50\ \text{K}$ oraz ciepło $Q_p$ potrzebne do jej izobarycznego ogrzania o tyle samo $\Delta T = 50\ \text{K}$, c) jaki procent ciepła $Q_p$ stanowi praca gazu $W_{\text{gazu}}$ dla gazu dwuatomowego.'
parts:
  - label: 'a) Wyznaczenie C_p ze związku Mayera'
    task: 'C_V = \frac{5}{2}R,\; C_p - C_V = R \implies C_p =\;?'
    idea: 'Przenosimy $C_V$ na prawą stronę związku Mayera i dodajemy ułamki.'
    steps:
      - eq: 'C_p = C_V + R = \frac{5}{2}R + R = \frac{7}{2}R'
        op: 'Podstawiamy $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$'
        why: 'Wartość liczbowa pozwala zobaczyć typowe rzędy wielkości ciepła molowego gazów.'
      - eq: 'C_p = 3{,}5 \cdot 8{,}31\ \text{J/(mol}\cdot\text{K)}'
        op: 'Mnożymy $3{,}5 \cdot 8{,}31 = 29{,}085 \approx 29{,}1$'
        why: 'Ciepło molowe $C_V = 2{,}5 \cdot 8{,}31 \approx 20{,}8\ \text{J/(mol}\cdot\text{K)}$, a różnica $29{,}1 - 20{,}8 = 8{,}3\ \text{J/(mol}\cdot\text{K)} = R$.'
    final: 'C_p = \frac{7}{2}R \approx 29{,}1\ \text{J/(mol}\cdot\text{K)}'
  - label: 'b) Porównanie Q_V i Q_p oraz c) udział pracy dla gazu dwuatomowego'
    task: '\begin{gathered}n = 4{,}0\ \text{mol},\; \Delta T = 50\ \text{K}, \\ C_V = \frac{5}{2}R,\; C_p = \frac{7}{2}R \implies Q_V,\; Q_p,\; \frac{W_{\text{gazu}}}{Q_p} =\;?\end{gathered}'
    idea: 'Obliczamy iloczyn $n R \Delta T$, a następnie mnożymy go kolejno przez $\frac{5}{2}$ (dostając $Q_V = \Delta U$) oraz przez $\frac{7}{2}$ (dostając $Q_p$). Udział pracy to $\frac{W_{\text{gazu}}}{Q_p} = \frac{R}{C_p}$.'
    steps:
      - label: 'Iloczyn bazowy nRΔT (= W_gazu w izobarze)'
        eq: '\begin{gathered}n R \Delta T = 4{,}0\ \text{mol} \cdot 8{,}31\ \text{J/(mol}\cdot\text{K)} \cdot 50\ \text{K} \\ = 200 \cdot 8{,}31\ \text{J} = 1662\ \text{J}\end{gathered}'
        op: 'Obliczamy $Q_V = \frac{5}{2} n R \Delta T$ oraz $Q_p = \frac{7}{2} n R \Delta T$'
        why: 'Zauważ, że $Q_p - Q_V = n R \Delta T = 1662\ \text{J}$ – dokładnie tyle wynosi praca rozprężania azotu w przemianie izobarycznej!'
      - eq: '\begin{gathered}Q_V = 2{,}5 \cdot 1662\ \text{J} = 4155\ \text{J} \approx 4{,}16\ \text{kJ} \\ Q_p = 3{,}5 \cdot 1662\ \text{J} = 5817\ \text{J} \approx 5{,}82\ \text{kJ}\end{gathered}'
        op: 'Obliczamy udział pracy w przemianie izobarycznej na literach: $\frac{W_{\text{gazu}}}{Q_p} = \frac{n R \Delta T}{\frac{7}{2} n R \Delta T}$'
        why: 'Skrócenie $n R \Delta T$ daje dokładny ułamek niezależny od masy gazu i $\Delta T$.'
      - eq: '\frac{W_{\text{gazu}}}{Q_p} = \frac{n R \Delta T}{\frac{7}{2} n R \Delta T} = \frac{2}{7}'
        op: 'Wyrażamy ułamek $\frac{2}{7} \approx 0{,}286$ w procentach i zestawiamy wyniki'
        why: 'W gazie dwuatomowym część dostarczonej energii idzie także w rozkręcanie obrotu cząsteczek ($\Delta U$ jest większe niż dla helu), więc na pracę przypada mniejsza część ciepła ($28{,}6\%$ zamiast $40\%$).'
    final: 'Q_V \approx 4{,}16\ \text{kJ},\; Q_p \approx 5{,}82\ \text{kJ},\; \frac{W_{\text{gazu}}}{Q_p} = \frac{2}{7} \approx 28{,}6\%'
result: 'Aby ogrzać $4{,}0\ \text{mol}$ azotu o $50\ \text{K}$ pod stałym ciśnieniem, trzeba dostarczyć $5{,}82\ \text{kJ}$ – dokładnie o $1{,}66\ \text{kJ}$ (pracę rozprężania) więcej niż w stałej objętości ($4{,}16\ \text{kJ}$).'
```

### Przykład 3: Dwuetapowa przemiana na wykresach p(V) i p(T)

```derivation
title: 'Przykład 3: Przemiana dwuetapowa A → B → C (izochora + izobara) dla gazu jednoatomowego'
intro: 'Porcja gazu doskonałego jednoatomowego o stanie początkowym $A$: $p_0 = 1{,}0 \cdot 10^5\ \text{Pa}$, $V_0 = 2{,}0\ \text{dm}^3$, $T_0 = 300\ \text{K}$ przeszła kolejno dwa etapy: najpierw ogrzano ją **izochorycznie** do stanu $B$ o ciśnieniu $3p_0$, a następnie rozprężono **izobarycznie** do stanu $C$ o objętości $2V_0$. Wyznacz: a) parametry $(p, V, T)$ w stanach $B$ i $C$ oraz opis obu etapów na wykresach $p(V)$ i $p(T)$, b) całkowitą zmianę energii wewnętrznej $\Delta U_{AC}$, całkowitą pracę wykonaną przez gaz $W_{\text{gazu}, AC}$ oraz całkowite pobrane ciepło $Q_{AC}$.'
parts:
  - label: 'a) Parametry stanów B i C oraz wykresy p(V) i p(T)'
    task: '\begin{gathered}A(p_0, V_0, T_0) \xrightarrow{V=\text{const}} B(3p_0, V_0, T_B) \\ \xrightarrow{p=\text{const}} C(3p_0, 2V_0, T_C) \implies T_B,\; T_C =\;?\end{gathered}'
    idea: 'Stosujemy prawo $\frac{pV}{T} = \text{const}$ kolejno na odcinku $AB$ ($V = \text{const} \implies p \propto T$) i na odcinku $BC$ ($p = \text{const} \implies V \propto T$).'
    steps:
      - eq: '\begin{gathered}\text{Etap } A \to B\; (V = V_0):\quad \frac{3p_0}{T_B} = \frac{p_0}{T_0} \implies T_B = 3 T_0 \\ \text{Etap } B \to C\; (p = 3p_0):\quad \frac{2V_0}{T_C} = \frac{V_0}{T_B} \implies T_C = 2 T_B = 6 T_0\end{gathered}'
        op: 'Podstawiamy $p_0 = 1{,}0 \cdot 10^5\ \text{Pa}$, $V_0 = 2{,}0\ \text{dm}^3$ i $T_0 = 300\ \text{K}$ oraz opisujemy oba etapy na wykresach'
        why: 'Na wykresie $p(V)$: $A \to B$ to pionowy odcinek w górę przy $V = V_0$, a $B \to C$ to poziomy odcinek w prawo na wysokości $3p_0$. Na wykresie $p(T)$: $A \to B$ to odcinek skośny leżący na prostej przechodzącej przez $(0,0)$ od $(T_0, p_0)$ do $(3T_0, 3p_0)$, a $B \to C$ to poziomy odcinek w prawo od $(3T_0, 3p_0)$ do $(6T_0, 3p_0)$!'
      - eq: '\begin{gathered}B:\; p_B = 3{,}0 \cdot 10^5\ \text{Pa},\; V_B = 2{,}0\ \text{dm}^3,\; T_B = 3 \cdot 300\ \text{K} \\ C:\; p_C = 3{,}0 \cdot 10^5\ \text{Pa},\; V_C = 4{,}0\ \text{dm}^3,\; T_C = 6 \cdot 300\ \text{K}\end{gathered}'
        op: 'Obliczamy wartości temperatur $T_B$ i $T_C$ w kelwinach'
        why: 'Sześciokrotny wzrost iloczynu $pV$ między stanem $A$ ($p_0 V_0$) a stanem $C$ ($6 p_0 V_0$) oznacza sześciokrotny wzrost temperatury bezwzględnej.'
    final: 'T_B = 900\ \text{K}, \quad T_C = 1800\ \text{K}'
  - label: 'b) Całkowita zmiana ΔU, praca W_gazu i ciepło Q dla całego procesu A → C'
    task: '\begin{gathered}p_0 = 1{,}0 \cdot 10^5\ \text{Pa},\; V_0 = 2{,}0 \cdot 10^{-3}\ \text{m}^3 \\ \implies \Delta U_{AC},\; W_{\text{gazu}, AC},\; Q_{AC} =\;?\end{gathered}'
    idea: 'Wyznaczamy najpierw wzory w jednostkach $p_0 V_0$: $\Delta U_{AC} = U_C - U_A = \frac{3}{2}(p_C V_C - p_A V_A)$, praca na izochorze $AB$ wynosi zero, więc $W_{\text{gazu}, AC} = W_{\text{gazu}, BC} = 3p_0(2V_0 - V_0)$, a ciepło z I zasady to $Q_{AC} = \Delta U_{AC} + W_{\text{gazu}, AC}$.'
    steps:
      - label: 'Obliczenie ΔU, pracy i ciepła na literach w jednostkach p₀V₀'
        eq: '\begin{gathered}\Delta U_{AC} = \frac{3}{2}(p_C V_C - p_A V_A) \\ = \frac{3}{2}(3p_0 \cdot 2V_0 - p_0 V_0) = \frac{15}{2} p_0 V_0 \\ W_{\text{gazu}, AC} = 0 + 3p_0 (2V_0 - V_0) = 3 p_0 V_0 \\ Q_{AC} = \Delta U_{AC} + W_{\text{gazu}, AC} = \frac{21}{2} p_0 V_0\end{gathered}'
        op: 'Obliczamy wartość iloczynu bazowego $p_0 V_0$ w dżulach (zamieniając $V_0 = 2{,}0\ \text{dm}^3 = 2{,}0 \cdot 10^{-3}\ \text{m}^3$)'
        why: 'Praca na etapie $AB$ wynosi zero (pionowy odcinek na $p(V)$), a na etapie $BC$ to pole prostokąta o wysokości $3p_0$ i szerokości $V_0$.'
      - eq: 'p_0 V_0 = 1{,}0 \cdot 10^5\ \text{Pa} \cdot 2{,}0 \cdot 10^{-3}\ \text{m}^3 = 200\ \text{J}'
        op: 'Podstawiamy $p_0 V_0 = 200\ \text{J}$ do wszystkich trzech wzorów'
        why: 'Kontrola: $Q_{AB} = \frac{3}{2}(3 - 1)p_0 V_0 = 3 p_0 V_0 = 600\ \text{J}$ oraz $Q_{BC} = \frac{5}{2}(6 - 3)p_0 V_0 = 7{,}5 p_0 V_0 = 1500\ \text{J}$; suma $600 + 1500 = 2100\ \text{J}$!'
      - eq: '\begin{gathered}\Delta U_{AC} = 7{,}5 \cdot 200\ \text{J} = +1500\ \text{J} \\ W_{\text{gazu}, AC} = 3 \cdot 200\ \text{J} = +600\ \text{J}\; (W_{AC} = -600\ \text{J}) \\ Q_{AC} = 10{,}5 \cdot 200\ \text{J} = +2100\ \text{J}\end{gathered}'
        op: 'Zamieniamy dżule na kilodżule ($1\ \text{kJ} = 1000\ \text{J}$)'
        why: 'Zgodnie z I zasadą: $\Delta U_{AC} = Q_{AC} + W_{AC} = 2100\ \text{J} + (-600\ \text{J}) = +1500\ \text{J}$!'
    final: '\Delta U_{AC} = +1{,}50\ \text{kJ},\; W_{\text{gazu}, AC} = +0{,}60\ \text{kJ},\; Q_{AC} = +2{,}10\ \text{kJ}'
result: 'W całym dwuetapowym procesie gaz pobrał $2{,}10\ \text{kJ}$ ciepła, wykonał $0{,}60\ \text{kJ}$ pracy (wyłącznie w drugim etapie!) i zwiększył swoją energię wewnętrzną o $1{,}50\ \text{kJ}$.'
```

```scene
experiment: 'Przeciągnij tłok przez położenie 2 dm³. Po której stronie gaz wykonuje pracę dodatnią? Porównaj $W_g$ i pracę nad gazem $W=-W_g$.'
model: fizyka/praca-gazu
title: 'Ta sama zmiana objętości, różne prace'
caption: 'Przeciągnij zielony tłok lub użyj suwaka. Stan początkowy to 2 dm³ i 200 kPa. Pole pod krzywą daje wartość bezwzględną pracy gazu Wg. W konwencji lekcji praca nad gazem wynosi W = −Wg. Gaz doskonały jest jednoatomowy, procesy są odwracalne.'
height: 434
start: steps
controls:
  - id: rodzaj
    type: choice
    label: 'Przemiana'
    value: 0
    options: [{ value: 0, label: 'izobara' }, { value: 3, label: 'izoterma' }, { value: 5, label: 'adiabata' }]
  - { id: 'objetosc', label: 'Końcowa objętość', type: 'slider', min: 1.5, max: 5, step: 0.1, unit: 'dm³', value: 4 }
steps:
  - title: 'Prostokąt'
    text: 'Gaz wykonuje dodatnią pracę. Sprawdź wynik, licząc pole prostokąta w kPa · dm³.'
    state: { rodzaj: 0, objetosc: 4 }
  - title: 'Stała temperatura'
    text: 'Pole jest mniejsze niż pod izobarą. Całe pobrane ciepło równoważy pracę gazu, bo energia wewnętrzna się nie zmienia.'
    state: { rodzaj: 3, objetosc: 4 }
  - title: 'Bez wymiany ciepła'
    text: 'Rozprężający się gaz traci energię wewnętrzną. Przesuń suwak poniżej 2 dm³ i sprawdź, co zmieniło znak przy sprężaniu.'
    state: { rodzaj: 5, objetosc: 4 }
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania obejmujące przemianę izotermiczną, adiabatyczną oraz przemianę liniową (trapez pod wykresem $p(V)$). Zawsze jawnie wypisuj znak pracy sił zewnętrznych $W$ i pracy gazu $W_{\text{gazu}}$!

```reveal
title: 'Zadanie 1: Izotermiczne rozprężanie gazu doskonałego'
prompt: 'Porcja gazu doskonałego rozprężyła się izotermicznie, pobierając z otoczenia ciepło $Q = +1{,}20\ \text{kJ}$. Podczas tej przemiany ciśnienie gazu zmalało z $p_1 = 3{,}0\ \text{bar}$ do $p_2 = 1{,}0\ \text{bar}$. Oblicz: a) zmianę energii wewnętrznej $\Delta U$, pracę sił zewnętrznych $W$ oraz pracę wykonaną przez gaz $W_{\text{gazu}}$, b) stosunek objętości końcowej do początkowej $\frac{V_2}{V_1}$.'
hint: 'W przemianie izotermicznej temperatura jest stała ($\Delta T = 0$), więc dla gazu doskonałego $\Delta U = 0$. Zastosuj $\Delta U = Q + W$ oraz prawo Boyle''a–Mariotte''a $p_1 V_1 = p_2 V_2$!'
parts:
  - label: 'a) Bilans energii w przemianie izotermicznej'
    task: 'T = \text{const},\; Q = +1{,}20\ \text{kJ} \implies \Delta U,\; W,\; W_{\text{gazu}} =\;?'
    idea: 'Ponieważ dla gazu doskonałego $T = \text{const} \implies \Delta U = 0$, z pierwszej zasady termodynamiki $0 = Q + W$ dostajemy natychmiast $W = -Q$ oraz $W_{\text{gazu}} = -W = Q$.'
    steps:
      - eq: '\Delta U = 0 \implies 0 = Q + W'
        op: 'Wyznaczamy na literach pracę sił zewnętrznych $W$ oraz pracę wykonaną przez gaz $W_{\text{gazu}} = -W$'
        why: 'Całe ciepło pobrane przez gaz w przemianie izotermicznej zostaje w 100% zużyte na wykonanie pracy rozprężania.'
      - eq: 'W = -Q, \qquad W_{\text{gazu}} = -W = Q'
        op: 'Podstawiamy $Q = +1{,}20\ \text{kJ}$ z wyraźnym uwzględnieniem znaków'
        why: 'Gaz się rozpręża ($\Delta V > 0$), więc $W_{\text{gazu}} > 0$ i $W < 0$.'
    final: '\Delta U = 0,\quad W = -1{,}20\ \text{kJ},\quad W_{\text{gazu}} = +1{,}20\ \text{kJ}'
  - label: 'b) Stosunek objętości końcowej do początkowej'
    task: 'T = \text{const},\; p_1 = 3{,}0\ \text{bar},\; p_2 = 1{,}0\ \text{bar} \implies \frac{V_2}{V_1} =\;?'
    idea: 'W stałej temperaturze iloczyn ciśnienia i objętości stałej liczby moli gazu doskonałego jest stały ($p_1 V_1 = p_2 V_2$), skąd $\frac{V_2}{V_1} = \frac{p_1}{p_2}$.'
    steps:
      - eq: 'p_1 V_1 = p_2 V_2 \implies \frac{V_2}{V_1} = \frac{p_1}{p_2}'
        op: 'Podstawiamy $p_1 = 3{,}0\ \text{bar}$ oraz $p_2 = 1{,}0\ \text{bar}$'
        why: 'Bary skracają się w ilorazie bez potrzeby zamiany na paskale.'
      - eq: '\frac{V_2}{V_1} = \frac{3{,}0\ \text{bar}}{1{,}0\ \text{bar}}'
        op: 'Skracamy jednostki ciśnienia i wykonujemy dzielenie'
        why: 'Trzykrotny spadek ciśnienia przy stałej temperaturze oznacza dokładnie trzykrotny wzrost objętości gazu.'
    final: '\frac{V_2}{V_1} = 3{,}0'
result: 'Zmiana energii wewnętrznej wynosi $0$, gaz wykonał pracę $+1{,}20\ \text{kJ}$ (praca sił zewnętrznych $W = -1{,}20\ \text{kJ}$), a jego objętość wzrosła trzykrotnie.'
```

```reveal
title: 'Zadanie 2: Adiabatyczne sprężanie powietrza – skok temperatury w pompce'
prompt: 'W doskonale izolowanym termicznie cylindrze (przemiana adiabatyczna, $Q = 0$) znajduje się $n = 2{,}0\ \text{mol}$ powietrza (traktowanego jako gaz doskonały dwuatomowy o $C_V = \frac{5}{2}R$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$) o temperaturze początkowej $t_1 = 20\ ^\circ\text{C}$. Szybko wciskając tłok, siła zewnętrzna wykonała nad gazem pracę $W = +831\ \text{J}$. Oblicz przyrost temperatury $\Delta T$ oraz końcową temperaturę $t_2$ powietrza.'
hint: 'W przemianie adiabatycznej $Q = 0$, więc z I zasady termodynamiki $\Delta U = W$. Ponieważ jednocześnie $\Delta U = n C_V \Delta T = \frac{5}{2} n R \Delta T$, przyrównaj oba wzory i wyznacz $\Delta T$!'
idea: 'Korzystamy z $Q = 0 \implies \Delta U = W$ oraz z uniwersalnego wzoru $\Delta U = n C_V \Delta T = \frac{5}{2} n R \Delta T$, skąd natychmiast wyznaczamy $\Delta T$.'
steps:
  - eq: '\begin{gathered}\Delta U = Q + W = 0 + W = W \\ \Delta U = n C_V \Delta T = \frac{5}{2} n R \Delta T\end{gathered}'
    op: 'Przyrównujemy oba wyrażenia na $\Delta U$ i wyznaczamy $\Delta T$ na literach'
    why: 'Znak $W = +831\ \text{J} > 0$ (sprężanie!) od razu gwarantuje dodatni przyrost temperatury ($\Delta T > 0$).'
  - eq: '\frac{5}{2} n R \Delta T = W \implies \Delta T = \frac{2 W}{5 n R}'
    op: 'Sprawdzamy jednostki i podstawiamy $W = +831\ \text{J}$, $n = 2{,}0\ \text{mol}$ oraz $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$'
    why: 'Kontrola jednostek: $\frac{\text{J}}{\text{mol}\cdot\text{J/(mol}\cdot\text{K)}} = \text{K}$.'
  - eq: '\begin{gathered}\Delta T = \frac{2 \cdot 831\ \text{J}}{5 \cdot 2{,}0\ \text{mol} \cdot 8{,}31\ \text{J/(mol}\cdot\text{K)}} \\ = \frac{2 \cdot 831}{10 \cdot 8{,}31}\ \text{K} = \frac{2 \cdot 831}{83{,}1}\ \text{K}\end{gathered}'
    op: 'Skracamy $\frac{831}{83{,}1} = 10$ i mnożymy $2 \cdot 10 = 20\ \text{K}$'
    why: 'Dodajemy przyrost $\Delta t = 20\ ^\circ\text{C}$ do temperatury początkowej $t_1 = 20\ ^\circ\text{C}$.'
  - eq: 't_2 = t_1 + \Delta t = 20\ ^\circ\text{C} + 20\ ^\circ\text{C}'
    op: 'Wykonujemy dodawanie'
    why: 'Bez dopływu ciepła z zewnątrz powietrze ogrzało się z $20\ ^\circ\text{C}$ do $40\ ^\circ\text{C}$ wyłącznie kosztem pracy sprężania!'
final: '\Delta T = +20\ \text{K}, \quad t_2 = 40\ ^\circ\text{C}'
result: 'Temperatura sprężonego adiabatycznie powietrza wzrosła o $20\ \text{K}$, osiągając $40\ ^\circ\text{C}$. W silnikach Diesla tak silne sprężanie adiabatyczne podnosi temperaturę powietrza powyżej $600\ ^\circ\text{C}$ i powoduje samozapłon paliwa bez świecy zapłonowej!'
```

```reveal
title: 'Zadanie 3: Przemiana liniowa (trapez pod wykresem p(V)) dla gazu jednoatomowego'
prompt: 'Stan $n$ moli gazu doskonałego jednoatomowego zmieniono wzdłuż odcinka prostej na wykresie $p(V)$ od stanu $1$ ($p_1 = 1{,}0 \cdot 10^5\ \text{Pa}$, $V_1 = 2{,}0\ \text{dm}^3$) do stanu $2$ ($p_2 = 3{,}0 \cdot 10^5\ \text{Pa}$, $V_2 = 6{,}0\ \text{dm}^3$). Oblicz: a) pracę wykonaną przez gaz $W_{\text{gazu}}$ (oraz pracę sił zewnętrznych $W$), b) zmianę energii wewnętrznej $\Delta U$ gazu, c) ciepło $Q$ wymienione przez gaz z otoczeniem (wskaż, czy ciepło zostało pobrane, czy oddane).'
hint: 'Figura pod odcinkiem prostej na wykresie $p(V)$ to TRAPEZ o podstawach $p_1$ i $p_2$ oraz wysokości $(V_2 - V_1)$! Zmianę energii wewnętrznej gazu jednoatomowego policz najprościej z $\Delta U = \frac{3}{2}(p_2 V_2 - p_1 V_1)$, a na końcu użyj $Q = \Delta U + W_{\text{gazu}}$!'
parts:
  - label: 'a) Praca gazu jako pole trapezu pod wykresem p(V)'
    task: '\begin{gathered}p_1 = 1{,}0 \cdot 10^5\ \text{Pa},\; p_2 = 3{,}0 \cdot 10^5\ \text{Pa}, \\ V_1 = 2{,}0 \cdot 10^{-3}\ \text{m}^3,\; V_2 = 6{,}0 \cdot 10^{-3}\ \text{m}^3 \implies W_{\text{gazu}},\; W =\;?\end{gathered}'
    idea: 'Ponieważ objętość rośnie ($V_2 > V_1$), praca gazu jest dodatnia i równa polu trapezu: $W_{\text{gazu}} = \frac{p_1 + p_2}{2}(V_2 - V_1)$.'
    steps:
      - eq: 'W_{\text{gazu}} = \frac{p_1 + p_2}{2} \cdot (V_2 - V_1)'
        op: 'Zamieniamy objętości na $\text{m}^3$ ($V_2 - V_1 = 4{,}0 \cdot 10^{-3}\ \text{m}^3$) i podstawiamy ciśnienia'
        why: 'Kontrola jednostek: $\text{Pa}\cdot\text{m}^3 = \text{J}$.'
      - eq: '\begin{gathered}W_{\text{gazu}} = \frac{1{,}0 \cdot 10^5 + 3{,}0 \cdot 10^5}{2}\ \text{Pa} \cdot 4{,}0 \cdot 10^{-3}\ \text{m}^3 \\ = 2{,}0 \cdot 10^5\ \text{Pa} \cdot 4{,}0 \cdot 10^{-3}\ \text{m}^3\end{gathered}'
        op: 'Mnożymy $2{,}0 \cdot 4{,}0 = 8{,}0$ oraz $10^5 \cdot 10^{-3} = 10^2$'
        why: 'Otrzymujemy $W_{\text{gazu}} = +800\ \text{J}$, a praca sił zewnętrznych to $W = -W_{\text{gazu}} = -800\ \text{J}$.'
    final: 'W_{\text{gazu}} = +800\ \text{J}, \quad W = -800\ \text{J}'
  - label: 'b) Zmiana energii wewnętrznej ΔU i c) ciepło Q'
    task: '\begin{gathered}p_1 V_1 = 200\ \text{J},\; p_2 V_2 = 1800\ \text{J}, \\ W_{\text{gazu}} = +800\ \text{J} \implies \Delta U,\; Q =\;?\end{gathered}'
    idea: 'Dla gazu jednoatomowego $\Delta U = \frac{3}{2}(p_2 V_2 - p_1 V_1)$, a następnie z I zasady $Q = \Delta U - W = \Delta U + W_{\text{gazu}}$.'
    steps:
      - eq: '\begin{gathered}p_1 V_1 = 1{,}0 \cdot 10^5 \cdot 2{,}0 \cdot 10^{-3}\ \text{J} = 200\ \text{J} \\ p_2 V_2 = 3{,}0 \cdot 10^5 \cdot 6{,}0 \cdot 10^{-3}\ \text{J} = 1800\ \text{J}\end{gathered}'
        op: 'Podstawiamy oba iloczyny do wzoru $\Delta U = \frac{3}{2}(p_2 V_2 - p_1 V_1)$'
        why: 'Temperatura bezwzględna wzrosła dziewięciokrotnie ($\frac{p_2 V_2}{p_1 V_1} = 9$), więc energia wewnętrzna gwałtownie wzrosła.'
      - eq: '\begin{gathered}\Delta U = \frac{3}{2}(1800\ \text{J} - 200\ \text{J}) = 1{,}5 \cdot 1600\ \text{J} = +2400\ \text{J} \\ Q = \Delta U + W_{\text{gazu}} = 2400\ \text{J} + 800\ \text{J}\end{gathered}'
        op: 'Dodajemy $2400 + 800 = +3200\ \text{J}$'
        why: 'Ponieważ $Q > 0$, gaz pobrał z otoczenia $3{,}20\ \text{kJ}$ ciepła.'
    final: '\Delta U = +2400\ \text{J},\quad Q = +3200\ \text{J}\; (\text{pobrane})'
result: 'Gaz wykonał pracę $+800\ \text{J}$, zwiększył energię wewnętrzną o $+2400\ \text{J}$ i pobrał łącznie $+3200\ \text{J}$ ($3{,}20\ \text{kJ}$) ciepła.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz I zasadę termodynamiki i rozpoznajesz przemiany gazowe
questions:
  - question: 'Podczas pewnej przemiany gaz doskonały oddał do otoczenia $400\ \text{J}$ ciepła, a jednocześnie siły zewnętrzne sprężyły go, wykonując nad nim pracę $700\ \text{J}$. Ile wynosi zmiana energii wewnętrznej $\Delta U$ tego gazu?'
    options:
      - text: '$-1100\ \text{J}$'
        feedback: 'Sprawdź znaki: sprężanie oznacza dodatnią pracę sił zewnętrznych ($W = +700\ \text{J}$), a oddanie ciepła to $Q = -400\ \text{J}$.'
      - text: '$+1100\ \text{J}$'
        feedback: 'Skoro gaz ODDAŁ ciepło do otoczenia, to w równaniu $\Delta U = Q + W$ ciepło $Q$ ma znak minus ($Q = -400\ \text{J}$).'
      - text: '$+300\ \text{J}$'
        correct: true
      - text: '$-300\ \text{J}$'
        feedback: 'Odwrócono znaki: $W = +700\ \text{J}$ (wpływ energii przez sprężanie) przeważa nad stratą ciepła $Q = -400\ \text{J}$, więc $\Delta U = -400 + 700 = +300\ \text{J}$.'
    explanation: 'W konwencji $\Delta U = Q + W$ oddanie ciepła to $Q = -400\ \text{J}$, a praca sił zewnętrznych podczas sprężania to $W = +700\ \text{J}$. Stąd $\Delta U = -400\ \text{J} + 700\ \text{J} = +300\ \text{J}$ (temperatura gazu wzrosła!).'
  - question: 'Porcję gazu doskonałego rozprężono od objętości $V_1$ do $V_2 = 2V_1$ z tego samego stanu początkowego $(p_1, V_1, T_1)$ dwoma sposobami: raz izotermicznie, a raz adiabatycznie. W której przemianie gaz wykonał WIĘKSZĄ pracę $W_{\text{gazu}}$ i miał WYŻSZE ciśnienie końcowe?'
    options:
      - text: 'W przemianie izotermicznej – bo adiabata biegnie na wykresie $p(V)$ niżej i bardziej stromo niż izoterma'
        correct: true
      - text: 'W przemianie adiabatycznej – bo gaz nie traci ciepła do otoczenia'
        feedback: 'Podczas rozprężania gaz w izotermie POBIERA ciepło z otoczenia (a nie traci!), dzięki czemu jego temperatura i ciśnienie nie spadają tak gwałtownie jak w adiabacie.'
      - text: 'W obu przemianach praca gazu jest taka sama, bo zmiana objętości $(V_2 - V_1)$ jest identyczna'
        feedback: 'Praca to pole pod krzywą $p(V)$, a krzywe izotermy i adiabaty leżą na różnych wysokościach – ich pola pod wykresem są różne!'
      - text: 'W adiabatycznej wyższe jest ciśnienie, ale większa praca występuje w izotermicznej'
        feedback: 'Jeśli w adiabacie ciśnienie w każdym punkcie rozprężania jest niższe niż w izotermie, to zarówno końcowe ciśnienie, jak i pole pod krzywą są w adiabacie mniejsze.'
    explanation: 'Podczas rozprężania adiabatycznego ($Q = 0$) gaz wykonuje pracę kosztem własnej energii wewnętrznej, więc jego temperatura spada. Z $p = \frac{nRT}{V}$ wynika, że krzywa adiabaty opada poniżej izotermy – ma więc niższe ciśnienie końcowe i mniejsze pole pod wykresem (mniejszą pracę gazu).'
  - question: 'Dlaczego ciepło molowe gazu doskonałego pod stałym ciśnieniem $C_p$ jest zawsze większe od ciepła molowego w stałej objętości $C_V$ dokładnie o uniwersalną stałą gazową $R$?'
    options:
      - text: 'Ponieważ pod stałym ciśnieniem wzrasta masa molowa gazu'
        feedback: 'Masa molowa zależy wyłącznie od rodzaju cząsteczek i nie zmienia się w żadnej przemianie.'
      - text: 'Ponieważ w przemianie izobarycznej część dostarczonego ciepła (równa $R$ na każdy mol i kelwin) zamienia się w pracę rozprężania gazu przeciwko otoczeniu'
        correct: true
      - text: 'Ponieważ w przemianie izobarycznej nie rośnie energia wewnętrzna gazu'
        feedback: 'Skoro temperatura rośnie o $\Delta T$, energia wewnętrzna rośnie o dokładnie tyle samo ($\Delta U = n C_V \Delta T$) w obu przemianach!'
      - text: 'Ponieważ w przemianie izochorycznej gaz oddaje ciepło przez ścianki'
        feedback: 'W obu przemianach ogrzewania gaz pobiera ciepło – różnica wynika wyłącznie z pracy objętościowej $W_{\text{gazu}} = p\Delta V = nR\Delta T$.'
    explanation: 'Aby podnieść temperaturę $1\ \text{mola}$ gazu o $1\ \text{K}$, trzeba zwiększyć jego energię wewnętrzną o $C_V$. Przy $V = \text{const}$ to wszystko ($W_{\text{gazu}} = 0$). Przy $p = \text{const}$ gaz dodatkowo rozpręża się i wykonuje pracę $p\Delta V = 1\cdot R \cdot 1 = R$, dlatego $C_p = C_V + R$.'
  - question: 'Wykres pewnej przemiany stałej masy gazu doskonałego na płaszczyźnie $p(T)$ jest odcinkiem prostej, której przedłużenie przechodzi przez początek układu współrzędnych $(0\ \text{K}, 0\ \text{Pa})$. Jaką przemianą jest ten proces i ile wynosi w nim praca gazu?'
    options:
      - text: 'Przemianą izobaryczną; praca gazu wynosi $p\Delta V$'
        feedback: 'Przemiana izobaryczna ($p = \text{const}$) na wykresie $p(T)$ to odcinek POZIOMY, a nie skośny przez $(0,0)$!'
      - text: 'Przemianą izotermiczną; praca gazu jest równa ciepłu $Q$'
        feedback: 'Przemiana izotermiczna ($T = \text{const}$) na wykresie $p(T)$ to odcinek PIONOWY!'
      - text: 'Przemianą adiabatyczną; praca gazu jest równa $-\Delta U$'
        feedback: 'W przemianie adiabatycznej $p$ nie jest wprost proporcjonalne do pierwszej potęgi $T$.'
      - text: 'Przemianą izochoryczną ($V = \text{const}$); praca gazu wynosi dokładnie zero'
        correct: true
    explanation: 'Z równania Clapeyrona $p = \left(\frac{nR}{V}\right) T$: ciśnienie $p$ jest wprost proporcjonalne do $T$ wtedy i tylko wtedy, gdy współczynnik $\frac{nR}{V}$ jest stały, czyli $V = \text{const}$ (przemiana izochoryczna). W przemianie izochorycznej $\Delta V = 0$, więc $W_{\text{gazu}} = W = 0$.'
  - question: 'Porcję gazu doskonałego jednoatomowego ogrzano pod stałym ciśnieniem, dostarczając jej $Q = 500\ \text{J}$ ciepła. Ile wyniosła praca wykonana przez ten gaz ($W_{\text{gazu}}$) oraz przyrost jego energii wewnętrznej ($\Delta U$)?'
    options:
      - text: '$W_{\text{gazu}} = 250\ \text{J}$, $\Delta U = 250\ \text{J}$'
        feedback: 'Podział nie wynosi 50/50! Dla gazu jednoatomowego $C_V = \frac{3}{2}R$ i $C_p = \frac{5}{2}R$, więc $\frac{\Delta U}{Q} = \frac{3}{5} = 60\%$, a $\frac{W_{\text{gazu}}}{Q} = \frac{2}{5} = 40\%$.'
      - text: '$W_{\text{gazu}} = 300\ \text{J}$, $\Delta U = 200\ \text{J}$'
        feedback: 'Zamieniono wartości miejscami! Większa część ciepła ($\frac{3}{5} = 300\ \text{J}$) idzie na wzrost energii wewnętrznej $\Delta U$, a mniejsza ($\frac{2}{5} = 200\ \text{J}$) na pracę gazu.'
      - text: '$W_{\text{gazu}} = 200\ \text{J}$, $\Delta U = 300\ \text{J}$'
        correct: true
      - text: '$W_{\text{gazu}} = 0\ \text{J}$, $\Delta U = 500\ \text{J}$'
        feedback: 'Taki podział zachodzi w przemianie izochorycznej ($V = \text{const}$), a tu gaz ogrzewano pod stałym ciśnieniem ($p = \text{const}$).'
    explanation: 'W przemianie izobarycznej gazu jednoatomowego $\Delta U = \frac{3}{2}nR\Delta T$, $W_{\text{gazu}} = nR\Delta T$, $Q = \frac{5}{2}nR\Delta T$. Zatem $\Delta U = \frac{3}{5}Q = 300\ \text{J}$, a $W_{\text{gazu}} = \frac{2}{5}Q = 200\ \text{J}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – I zasada termodynamiki, ciepło molowe i przemiany gazowe
text: |
  - **I zasada termodynamiki (konwencja CKE):** $\Delta U = Q + W = Q - W_{\text{gazu}}$, gdzie $Q > 0$ oznacza pobranie ciepła przez gaz, $W > 0$ to praca sił zewnętrznych nad gazem (sprężanie, $\Delta V < 0$), a $W_{\text{gazu}} = -W > 0$ to praca wykonana przez gaz (rozprężanie, $\Delta V > 0$).
  - **Praca na wykresie $p(V)$:** wartość bezwzględna pracy jest równa polu pod wykresem $p(V)$ (dla izobary $W_{\text{gazu}} = p\Delta V = nR\Delta T$, dla izochory $W_{\text{gazu}} = 0$).
  - **Uniwersalny wzór na $\Delta U$ i związek Mayera:** dla gazu doskonałego w KAŻDEJ przemianie $\Delta U = n C_V \Delta T$, przy czym $C_p - C_V = R$ (gaz jednoatomowy: $C_V = \frac{3}{2}R, C_p = \frac{5}{2}R$; dwuatomowy: $C_V = \frac{5}{2}R, C_p = \frac{7}{2}R$).
  - **Cztery przemiany gazowe:** izochoryczna ($W = 0, Q = \Delta U$), izobaryczna ($W_{\text{gazu}} = p\Delta V, Q = n C_p \Delta T$), izotermiczna ($\Delta U = 0, Q = W_{\text{gazu}}$, hiperbola $pV = \text{const}$) oraz adiabatyczna ($Q = 0, \Delta U = W$, krzywa bardziej stroma na $p(V)$ niż izoterma).
```
