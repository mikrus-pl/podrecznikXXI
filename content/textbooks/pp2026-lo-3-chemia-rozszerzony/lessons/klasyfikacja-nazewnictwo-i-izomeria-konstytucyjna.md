---
title: "Klasyfikacja związków organicznych, nazewnictwo IUPAC i izomeria konstytucyjna"
requirements: ["XII.1", "XII.2", "XII.3"]
minutes: 45
status: recenzja
goals:
  - sklasyfikujesz związki organiczne do węglowodorów oraz pochodnych jednofunkcyjnych i wielofunkcyjnych na podstawie budowy lub wzoru,
  - zamienisz bezbłędnie wzór empiryczny, sumaryczny, półstrukturalny i szkieletowy oraz obliczysz stopień nienasycenia cząsteczki,
  - utworzysz poprawne nazwy systematyczne IUPAC związków do 8 atomów węgla w szkielecie z zastosowaniem hierarchii pierwszeństwa grup funkcyjnych i lokantów,
  - rozróżnisz i narysujesz izomery konstytucyjne (łańcuchowe, położenia podstawnika lub wiązania wielokrotnego oraz grup funkcyjnych) dla zadanego wzoru sumarycznego.
keywords: [chemia organiczna, grupy funkcyjne, nazewnictwo IUPAC, pierwszeństwo grup funkcyjnych, wzory szkieletowe, szereg homologiczny, rzędowość, izomeria konstytucyjna, stopień nienasycenia]
---

## Ten sam zestaw atomów C₄H₈O₂ – zapach zjełczałego masła albo aromat dojrzałych owoców!

Kwas butanowy (masłowy) i octan etylu (etanian etylu) mają dokładnie ten sam wzór sumaryczny: $\text{C}_4\text{H}_8\text{O}_2$. A jednak pierwszy związek odpowiada za odstraszający zapach zjełczałego masła, podczas gdy drugi pachnie słodko, owocowo i stanowi składnik aromatów spożywczych oraz zmywaczy do paznokci. W chemii organicznej sam spis atomów to za mało – liczy się **kolejność połączeń** i **obecność grupy funkcyjnej**. W tej lekcji uporządkujesz mapę klas związków organicznych, poznasz pełne reguły nazewnictwa IUPAC z tabelą pierwszeństwa grup funkcyjnych oraz opanujesz systematyczne wyszukiwanie wszystkich izomerów konstytucyjnych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy z klasy II'
prompt: 'Jeśli chcesz odświeżyć cztery typy wzorów, rozpoznawanie grup funkcyjnych lub proste nazwy zwyczajowe, zajrzyj do kart poniżej.'
tabs:
  - label: Teoria strukturalna i wzory
    text: 'Atom węgla w związkach organicznych jest zawsze czterowartościowy, tlen dwuwartościowy, azot trójwartościowy, a wodór i fluorowce jednowartościowe.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/teoria-strukturalna-i-wzory-organiczne
    linkLabel: 'Wróć do teorii strukturalnej i wzorów'
  - label: Grupy funkcyjne
    text: 'Grupa funkcyjna to atom lub grupa atomów nadająca cząsteczce charakterystyczne właściwości chemiczne (np. $-\text{OH}$, $-\text{CHO}$, $-\text{COOH}$, $-\text{NH}_2$).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: 'Wróć do klas związków organicznych'
  - label: Nazewnictwo podstawowe
    text: 'Rdzeń nazwy zależy od liczby atomów węgla w łańcuchu głównym: met- (1), et- (2), prop- (3), but- (4), pent- (5), heks- (6), hept- (7), okt- (8).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/nazewnictwo-systematyczne-i-zwyczajowe
    linkLabel: 'Wróć do nazewnictwa (zakres podstawowy)'
  - label: Izomeria konstytucyjna
    text: 'Izomery konstytucyjne mają ten sam wzór sumaryczny, ale inną kolejność połączenia atomów (inną konstytucję).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: 'Wróć do podstaw izomerii konstytucyjnej'
```

## 1. Klasyfikacja związków organicznych i rodzaje wzorów

Wszystkie związki organiczne dzielimy w chemii rozszerzonej na trzy główne rodziny:
1. **Węglowodory** (wyłącznie atomy $\text{C}$ i $\text{H}$):
   - **nasycone** (same wiązania pojedyncze $\text{C}-\text{C}$): alkany ($\text{C}_n\text{H}_{2n+2}$) i cykloalkany ($\text{C}_n\text{H}_{2n}$),
   - **nienasycone**: alkeny (jedno wiązanie $\text{C}=\text{C}$, $\text{C}_n\text{H}_{2n}$), alkadieny, alkiny (jedno wiązanie $\text{C}\equiv\text{C}$, $\text{C}_n\text{H}_{2n-2}$),
   - **aromatyczne (areny)**: zawierają zdelokalizowany pierścień aromatyczny, np. benzen ($\text{C}_6\text{H}_6$) i toluen ($\text{C}_6\text{H}_5\text{CH}_3$).
2. **Jednofunkcyjne pochodne węglowodorów** (zawierają jeden rodzaj grupy funkcyjnej): fluorowcopochodne ($-\text{X}$), alkohole ($\text{R}-\text{OH}$), fenole ($\text{Ar}-\text{OH}$), etery ($\text{R}-\text{O}-\text{R}'$), aldehydy ($\text{R}-\text{CHO}$), ketony ($\text{R}-\text{CO}-\text{R}'$), kwasy karboksylowe ($\text{R}-\text{COOH}$), estry ($\text{R}-\text{COOR}'$), aminy ($\text{R}-\text{NH}_2$, $\text{R}_2\text{NH}$, $\text{R}_3\text{N}$), amidy ($\text{R}-\text{CONH}_2$).
3. **Związki wielofunkcyjne** (zawierają co najmniej dwie różne grupy funkcyjne): **hydroksykwasy** ($-\text{OH}$ i $-\text{COOH}$, np. kwas mlekowy), **aminokwasy** ($-\text{NH}_2$ i $-\text{COOH}$), **peptydy i białka**, **cukry** (polihydroksyaldehydy i polihydroksyketony).

### Pięć sposobów zapisu cząsteczki

Na maturze musisz płynnie przechodzić między każdym rodzajem wzoru (na przykładzie kwasu octowego / etanowego):
- **Wzór empiryczny (elementarny):** najprostszy stosunek całkowity atomów pierwiastków – $\text{CH}_2\text{O}$.
- **Wzór sumaryczny (rzeczywisty):** dokładna liczba atomów każdego pierwiastka w cząsteczce – $\text{C}_2\text{H}_4\text{O}_2$.
- **Wzór półstrukturalny (grupowy):** pokazuje szkielet węglowy z pogrupowanymi atomami wodoru – $\text{CH}_3-\text{COOH}$.
- **Wzór strukturalny (kreskowy):** każda kreska oznacza jedną parę elektronową wiązania kowalencyjnego (w tym wiązania $\text{C}-\text{H}$ i $\text{O}-\text{H}$).
- **Wzór szkieletowy (uproszczony):** nie rysuje się symboli $\text{C}$ ani związanych z nimi atomów $\text{H}$ – każdy wierzchołek i koniec odcinka to atom węgla uzupełniony w domyśle odpowiednią liczbą atomów $\text{H}$ do czterowartościowości; **heteroatomy ($\text{O}, \text{N}, \text{Cl}, \text{S}$) wraz z przyłączonymi do nich atomami $\text{H}$ wpisuje się zawsze jawnie!**

```callout
kind: wskazowka
title: 'Skrót maturalny: stopień nienasycenia'
text: |
  Zanim zaczniesz szukać izomerów dla wzoru $\text{C}_c\text{H}_h\text{O}_o\text{N}_n\text{X}_x$ (gdzie $\text{X} = \text{F}, \text{Cl}, \text{Br}, \text{I}$), oblicz **stopień nienasycenia** (liczbę par atomów wodoru, których brakuje względem alkanu):
  $$
  L_N = \frac{2c + 2 + n - h - x}{2}
  $$
  (atomy tlenu i siarki **nie** wpływają na $L_N$!). Interpretacja jest błyskawiczna:
  - $L_N = 0$ $\Rightarrow$ brak wiązań $\pi$ i brak pierścieni (alkan, alkohol nasycony, eter, amina nasycona),
  - $L_N = 1$ $\Rightarrow$ jedno wiązanie podwójne ($\text{C}=\text{C}$ lub $\text{C}=\text{O}$) **albo** jeden pierścień (cykloalkan, alken, aldehyd, keton, kwas karboksylowy, ester),
  - $L_N = 2$ $\Rightarrow$ jedno wiązanie potrójne, dwa wiązania podwójne, dwa pierścienie lub pierścień + wiązanie podwójne,
  - $L_N \ge 4$ $\Rightarrow$ bardzo często obecny jest **pierścień benzenowy** ($1$ pierścień $+ 3$ formalne wiązania podwójne $= 4$).
```

## 2. Nazewnictwo systematyczne IUPAC i pierwszeństwo grup funkcyjnych

Gdy w cząsteczce występuje kilka grup funkcyjnych, **tylko jedna – najważniejsza (grupa główna)** – decyduje o **przyrostku** (końcówce nazwy) i kierunku numeracji łańcucha. Wszystkie pozostałe grupy stają się **podstawnikami** zapisywanymi jako **przedrostki** (w kolejności alfabetycznej).

### Hierarchia pierwszeństwa grup funkcyjnych (od najważniejszej do podrzędnej)

$$
-\text{COOH} > -\text{COOR} > -\text{CHO} > \;>\text{C}=\text{O} > -\text{OH} > -\text{NH}_2 > \text{C}=\text{C} / \text{C}\equiv\text{C} > -\text{X},\ -\text{NO}_2,\ -\text{R}
$$

| Priorytet | Klasa związku | Grupa funkcyjna | Przyrostek (gdy grupa główna) | Przedrostek (gdy podstawnik) | Przykład nazwy IUPAC |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | Kwas karboksylowy | $-\text{COOH}$ | `kwas ...-owy` | `karboksy-` | kwas 2-hydroksypropanowy |
| **2** | Ester | $-\text{COOR}'$ | `...-ian ...-ylu` | `alkoksykarbonylo-` | etanian metylu (octan metylu) |
| **3** | Aldehyd | $-\text{CHO}$ | `-al` | `formylo-` / `okso-` | 3-hydroksybutanal |
| **4** | Keton | $>\text{C}=\text{O}$ | `-on` | `okso-` | kwas 3-oksobutanowy |
| **5** | Alkohol / fenol | $-\text{OH}$ | `-ol` | `hydroksy-` | 4-aminobutan-2-ol |
| **6** | Amina | $-\text{NH}_2$ | `-amina` | `amino-` | propano-1-amina |
| **7** | Alken / alkin | $\text{C}=\text{C}$ / $\text{C}\equiv\text{C}$ | `-en` / `-yn` (`-in`) | — | pent-3-en-1-ol |
| **8** | Zawsze podstawniki | $-\text{F, Cl, Br, I}$; $-\text{NO}_2$; $-\text{R}$ | *(brak przyrostka)* | `fluoro-, chloro-, bromo-, jodo-`, `nitro-`, `metylo-, etylo-...` | 2-bromo-3-chlorobutan |

### Pięć żelaznych kroków tworzenia nazwy IUPAC

1. **Wskaż grupę główną** (najwyżej w hierarchii powyżej) – ona wyznacza końcówkę nazwy.
2. **Wybierz łańcuch główny:** najdłuższy łańcuch węglowy zawierający atom węgla grupy głównej (lub do którego grupa główna jest bezpośrednio przyłączona) oraz możliwie najwięcej wiązań wielokrotnych. *(Uwaga: w alkanach bez grup funkcyjnych to po prostu najdłuższy łańcuch, a przy równej długości – bardziej rozgałęziony!)*
3. **Ponumeruj atomy węgla w łańcuchu głównym:** tak, aby **grupa główna otrzymała najniższy możliwy lokant** (w kwasach $-\text{COOH}$ i aldehydach $-\text{CHO}$ węgiel grupy funkcyjnej ma **zawsze numer 1** i tego lokanta nie piszemy!). Przy symetrii najniższy lokant dostaje kolejno: wiązanie wielokrotne (w remisie $\text{C}=\text{C}$ ma pierwszeństwo przed $\text{C}\equiv\text{C}$), a następnie podstawniki (zestaw lokantów porównujemy w pierwszym punkcie różnicy).
4. **Wypisz przedrostki alfabetycznie:** przedrostki zwielokrotniające (`di-`, `tri-`, `tetra-`) **nie wpływają na kolejność alfabetyczną**! Dlatego `3-etylo-2,2-dimetyloheksan` zaczyna się od `etylo-`, a dopiero potem `dimetylo-` (bo `e` stoi przed `m`).
5. **Zadbaj o interpunkcję:** cyfry oddzielamy od cyfr przecinkami (`2,3`), a cyfry od liter myślnikami (`2,3-dimetylo...`, `but-2-en-1-ol`).

## 3. Szereg homologiczny, rzędowość i izomeria konstytucyjna

- **Homologi** to związki tej samej klasy różniące się w budowie o jedną lub więcej grup metylenowych $-\text{CH}_2-$ (np. metanol $\text{CH}_3\text{OH}$, etanol $\text{CH}_3\text{CH}_2\text{OH}$, propan-1-ol $\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$). Tworzą **szereg homologiczny** opisany wspólnym wzorem ogólnym.
- **Rzędowość:**
  - **Atomu węgla** – liczba innych atomów **węgla** bezpośrednio związanych z danym atomem $\text{C}$ ($1^\circ, 2^\circ, 3^\circ, 4^\circ$; uwaga: w metanie $\text{CH}_4$ atom węgla bywa określany jako zerorzędowy lub nieklasyfikowany, a dla alkoholi metanol jest $1^\circ$).
  - **Alkoholu** – równa rzędowości atomu węgla, do którego przyłączona jest grupa $-\text{OH}$ (np. propan-2-ol to alkohol drugorzędowy, 2-metylopropan-2-ol to alkohol trzeciorzędowy).
  - **Aminy (pułapka!)** – równa liczbie podstawników węglowodorowych przyłączonych bezpośrednio do atomu **azotu**! Dlatego $\text{CH}_3\text{NH}_2$ i $(\text{CH}_3)_3\text{C}-\text{NH}_2$ to obie aminy **pierwszorzędowe** ($\text{R}-\text{NH}_2$), $(\text{CH}_3)_2\text{NH}$ jest drugorzędowa, a $(\text{CH}_3)_3\text{N}$ trzeciorzędowa.

### Trzy rodzaje izomerii konstytucyjnej

**Izomeria konstytucyjna** występuje wtedy, gdy związki mają ten sam wzór sumaryczny, ale różnią się kolejnością połączeń atomów. Dzielimy ją na trzy typy:

| Typ izomerii konstytucyjnej | Co się zmienia? | Przykłady par izomerów |
| :--- | :--- | :--- |
| **1. Łańcuchowa (szkieletowa)** | Sposób rozgałęzienia szkieletu węglowego | butan i 2-metylopropan ($\text{C}_4\text{H}_{10}$); pentan, 2-metylobutan i 2,2-dimetylopropan ($\text{C}_5\text{H}_{12}$) |
| **2. Położenia** | Lokant grupy funkcyjnej, podstawnika lub wiązania wielokrotnego na takim samym szkielecie | propan-1-ol i propan-2-ol ($\text{C}_3\text{H}_8\text{O}$); but-1-en i but-2-en ($\text{C}_4\text{H}_8$); 1,2-, 1,3- i 1,4-dimetylobenzen (ksyleny) |
| **3. Grup funkcyjnych (funkcyjna)** | Sam rodzaj grupy funkcyjnej – związki należą do **innych klas**! | • **alkohole $\leftrightarrow$ etery** ($\text{C}_n\text{H}_{2n+2}\text{O}$): etanol i eter dimetylowy<br>• **aldehydy $\leftrightarrow$ ketony** ($\text{C}_n\text{H}_{2n}\text{O}$): propanal i propanon (aceton)<br>• **kwasy karboksylowe $\leftrightarrow$ estry** ($\text{C}_n\text{H}_{2n}\text{O}_2$): kwas propanowy, octan metylu i mrówczan etylu<br>• **alkeny $\leftrightarrow$ cykloalkany** ($\text{C}_n\text{H}_{2n}$): propen i cyklopropan |

Porównaj w scenie interaktywnej dwa klasyczne izomery grup funkcyjnych o wzorze $\text{C}_2\text{H}_6\text{O}$ i przełącz wszystkie cztery sposoby zapisu wzorów.

```scene
model: chemia/wzory-i-izomery-wegla
title: Alkohol i eter o tym samym wzorze sumarycznym
caption: 'Oba związki mają wzór sumaryczny $\text{C}_2\text{H}_6\text{O}$ ($L_N = 0$), ale należą do różnych klas: alkoholi i eterów. Kliknij miniaturę izomeru na pasku i przełączaj rodzaj zapisu (w modelu suwak obraca cząsteczkę).'
height: 480
params: { widok: izomery, wzor: C2H6O }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: strukturalny
    options: [{ value: model, label: model 3D }, { value: strukturalny, label: strukturalny }, { value: polstrukturalny, label: półstrukturalny }, { value: szkieletowy, label: szkieletowy }]
  - { id: obrot, label: Obróć model, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
steps:
  - title: Pierwszy izomer – etanol (alkohol)
    text: 'Atom tlenu złączony z wodorem tworzy grupę hydroksylową na końcu łańcucha: $\text{CH}_3-\text{CH}_2-\text{OH}$. Policz wartościowości: $\text{C}$ ma $4$, $\text{O}$ ma $2$, $\text{H}$ ma $1$.'
    state: { nr: 1, zapis: strukturalny, obrot: 0 }
  - title: Drugi izomer – eter dimetylowy (eter)
    text: 'Ten sam wzór $\text{C}_2\text{H}_6\text{O}$, ale atom tlenu tworzy mostek między dwoma węglami: $\text{CH}_3-\text{O}-\text{CH}_3$. Brak grupy $-\text{OH}$ zmienia klasę związku!'
    state: { nr: 2, zapis: strukturalny, obrot: 0 }
  - title: Porównanie w zapisie szkieletowym
    text: 'We wzorze szkieletowym atomy $\text{C}$ i ich wodory są ukryte w końcach odcinków, ale heteroatom $\text{O}$ i wodór grupy $-\text{OH}$ zawsze zapisujemy jawnie.'
    state: { nr: 1, zapis: szkieletowy, obrot: 0 }
    focus: atom-o
  - title: Diametralnie różne właściwości fizyczne
    text: 'Etanol tworzy wiązania wodorowe i wrze w $+78\,^\circ\text{C}$, a eter dimetylowy w $-24\,^\circ\text{C}$ (gaz w temp. pokojowej!). Inna konstytucja = zupełnie inna substancja.'
    state: { nr: 1, zapis: model, obrot: 0 }
    focus: nazwa
  - title: Twoja kolej
    text: 'Przełącz eter dimetylowy na zapis szkieletowy. Ile atomów węgla i ile atomów wodoru kryje się w tej krótkiej łamanej? Sprawdź w zapisie strukturalnym.'
    state: { nr: 2, zapis: szkieletowy, obrot: 0 }
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Zawsze czterowartościowe. We wzorze szkieletowym każdy wierzchołek i koniec linii oznacza atom $\text{C}$.'
  - id: atom-h
    name: Atomy wodoru
    text: 'Jednowartościowe. W zapisie szkieletowym pomija się wyłącznie atomy $\text{H}$ przy węglu.'
  - id: atom-o
    name: Atom tlenu
    text: 'Heteroatom dwuwartościowy – jawnie widoczny w każdym typie wzoru.'
  - id: wzor-sumaryczny
    name: Wzór sumaryczny
    text: '$\text{C}_2\text{H}_6\text{O}$ – nie pozwala jeszcze odróżnić alkoholu od eteru.'
  - id: nazwa
    name: Nazwa systematyczna
    text: 'Jednoznacznie identyfikuje strukturę: etanol kontra metoksymetan (eter dimetylowy).'
  - id: izomery
    name: Pasek izomerów
    text: 'Umożliwia przełączanie między wszystkimi izomerami konstytucyjnymi o zadanym wzorze sumarycznym.'
```

## 4. Przykłady problemowe i obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – Wyznaczenie wzoru rzeczywistego i stopnia nienasycenia z analizy elementarnej'
intro: 'Związek organiczny o masie molowej $M = 88{,}0\ \text{g/mol}$ zawiera masowo $54{,}55\%$ węgla, $9{,}09\%$ wodoru i $36{,}36\%$ tlenu. Wyznacz jego wzór empiryczny, wzór sumaryczny oraz stopień nienasycenia $L_N$, a następnie wskaż dwie klasy związków jednofunkcyjnych, do których może należeć. Przyjmij $M_{\text{C}} = 12{,}0$, $M_{\text{H}} = 1{,}0$, $M_{\text{O}} = 16{,}0\ \text{g/mol}$.'
task: '\text{Wzór empiryczny, sumaryczny i}\ L_N\ \text{dla}\ M = 88{,}0\ \text{g/mol}'
idea: 'Dla $100\ \text{g}$ substancji wyznacz stosunek molowy $n_{\text{C}} : n_{\text{H}} : n_{\text{O}}$ (wzór empiryczny), porównaj jego masę z $88{,}0\ \text{g/mol}$ (wzór sumaryczny), a potem oblicz $L_N$.'
steps:
  - label: 'Krok 1 – Liczba moli pierwiastków w 100 g związku'
    eq: 'n_{\text{C}} : n_{\text{H}} : n_{\text{O}} = \frac{54{,}55}{12{,}0} : \frac{9{,}09}{1{,}0} : \frac{36{,}36}{16{,}0} = 4{,}546 : 9{,}09 : 2{,}273'
    op: 'Dzielimy wszystkie liczby przez najmniejszą wartość ($2{,}273$)'
  - label: 'Krok 2 – Wzór empiryczny i jego masa'
    eq: 'n_{\text{C}} : n_{\text{H}} : n_{\text{O}} = 2 : 4 : 1 \implies \text{wzór empiryczny:}\ \text{C}_2\text{H}_4\text{O}'
    op: 'Obliczamy masę jednostki empirycznej i mnożnik $k$'
  - eq: 'M_{\text{emp}} = 2\cdot 12{,}0 + 4\cdot 1{,}0 + 16{,}0 = 44{,}0\ \text{g/mol} \implies k = \frac{88{,}0}{44{,}0} = 2'
    op: 'Mnożymy indeksy wzoru empirycznego przez $2$'
  - label: 'Krok 3 – Wzór sumaryczny i stopień nienasycenia'
    eq: '\text{Wzór sumaryczny:}\ \text{C}_4\text{H}_8\text{O}_2'
    op: 'Obliczamy $L_N = \frac{2c + 2 - h}{2}$'
  - eq: 'L_N = \frac{2\cdot 4 + 2 - 8}{2} = 1'
final: '\text{Wzór empiryczny:}\ \text{C}_2\text{H}_4\text{O},\quad \text{sumaryczny:}\ \text{C}_4\text{H}_8\text{O}_2,\quad L_N = 1'
result: 'Ponieważ $L_N = 1$ i są $2$ atomy tlenu, związek jednofunkcyjny o tym wzorze należy do **kwasów karboksylowych** (np. kwas butanowy) lub **estrów** (np. octan etylu).'
```

```derivation
title: 'Przykład 2 – Nazewnictwo IUPAC związku wielofunkcyjnego i rozgałęzionego'
intro: 'Utwórz nazwę systematyczną IUPAC dla związku o wzorze półstrukturalnym $\text{CH}_3-\text{CH(Cl)}-\text{CH(OH)}-\text{CH}_2-\text{COOH}$.'
task: '\text{Nazwa IUPAC:}\ \text{CH}_3-\text{CH(Cl)}-\text{CH(OH)}-\text{CH}_2-\text{COOH}'
idea: 'Wykorzystaj hierarchię pierwszeństwa grup funkcyjnych: grupa $-\text{COOH}$ jest ważniejsza od $-\text{OH}$ i $-\text{Cl}$, więc wyznacza końcówkę i atom węgla nr 1.'
steps:
  - label: 'Krok 1 – Ustalenie grupy głównej i łańcucha głównego'
    eq: '-\text{COOH} > -\text{OH} > -\text{Cl} \implies \text{kwas ...-owy (5 atomów C: kwas pentanowy)}'
    op: 'Numerujemy łańcuch od węgla grupy karboksylowej jako $\text{C}1$'
    why: 'W kwasach karboksylowych węgiel grupy $-\text{COOH}$ ma zawsze lokant 1.'
  - label: 'Krok 2 – Lokanty i przedrostki podstawników'
    eq: '\overset{5}{\text{C}}\text{H}_3-\overset{4}{\text{C}}\text{H(Cl)}-\overset{3}{\text{C}}\text{H(OH)}-\overset{2}{\text{C}}\text{H}_2-\overset{1}{\text{C}}\text{OOH}'
    op: 'Przy $\text{C}3$ jest grupa $-\text{OH}$ (przedrostek `3-hydroksy-`), a przy $\text{C}4$ atom chloru (`4-chloro-`)'
  - label: 'Krok 3 – Kolejność alfabetyczna przedrostków'
    eq: '\text{c (chloro) przed h (hydroksy)} \implies \text{kwas 4-chloro-3-hydroksypentanowy}'
final: '\text{kwas 4-chloro-3-hydroksypentanowy}'
```

```derivation
title: 'Przykład 3 – Systematyczne wypisanie wszystkich izomerów kwasów i estrów o wzorze C₄H₈O₂'
intro: 'Wypisz wszystkie izomery konstytucyjne o wzorze $\text{C}_4\text{H}_8\text{O}_2$ będące kwasami karboksylowymi lub estrami oraz podaj ich nazwy systematyczne.'
task: '\text{Wszystkie kwasy i estry o wzorze}\ \text{C}_4\text{H}_8\text{O}_2'
idea: 'Podziel problem według klasy związku: najpierw wypisz wszystkie kwasy ($\text{R}-\text{COOH}$, gdzie $\text{R}$ ma $3$ atomy $\text{C}$), a potem wszystkie estry ($\text{R}^1-\text{COOR}^2$, rozdzielając pozostałe $3$ atomy $\text{C}$ między część kwasową i alkoholową: $0+3$, $1+2$ oraz $2+1$).'
steps:
  - label: 'Część 1 – Kwasy karboksylowe (2 izomery łańcuchowe)'
    eq: '\text{1)}\ \text{CH}_3\text{CH}_2\text{CH}_2\text{COOH}\quad (\text{kwas butanowy}), \qquad \text{2)}\ (\text{CH}_3)_2\text{CHCOOH}\quad (\text{kwas 2-metylopropanowy})'
    op: 'Teraz wypisujemy estry, rozdzielając $3$ atomy $\text{C}$ między resztę kwasową $\text{R}^1$ i alkoholową $\text{R}^2$'
    why: 'W grupie estrowej $-\text{COO}-$ jest już $1$ atom węgla, więc dla $\text{R}^1$ i $\text{R}^2$ zostają dokładnie $3$ atomy węgla.'
  - label: 'Część 2 – Estry kwasu metanowego (mrówkowego): 0 C w R¹ + 3 C w R² (2 izomery)'
    eq: '\text{3)}\ \text{HCOOCH}_2\text{CH}_2\text{CH}_3\ (\text{metanian propylu}), \qquad \text{4)}\ \text{HCOOCH(CH}_3)_2\ (\text{metanian izopropylu / propan-2-ylu})'
    op: 'Przesuwamy jeden atom $\text{C}$ do reszty kwasowej ($1 + 2$ oraz $2 + 1$)'
  - label: 'Część 3 – Estry kwasu etanowego i propanowego (2 izomery)'
    eq: '\text{5)}\ \text{CH}_3\text{COOCH}_2\text{CH}_3\ (\text{etanian etylu}), \qquad \text{6)}\ \text{CH}_3\text{CH}_2\text{COOCH}_3\ (\text{propanian metylu})'
final: '\text{Łącznie } 6\ \text{izomerów (2 kwasy i 4 estry)}'
```

## 5. Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – Nazewnictwo związków z wiązaniem podwójnym i podstawnikami'
prompt: 'Podaj nazwy systematyczne IUPAC następujących związków: a) $\text{CH}_2=\text{CH}-\text{CH(CH}_3)-\text{CH}_2-\text{OH}$, b) $\text{CH}_3-\text{CH(Br)}-\text{CH(CH}_3)-\text{CH}_2-\text{CH}_3$, c) $\text{CH}_3-\text{CO}-\text{CH}_2-\text{CH}_2-\text{CHO}$.'
hint: 'W a) grupa $-\text{OH}$ ma pierwszeństwo przed wiązaniem $\text{C}=\text{C}$! W b) wybierz najniższy zestaw lokantów. W c) grupa aldehydowa $-\text{CHO}$ ma pierwszeństwo przed ketonową $>\text{C}=\text{O}$ (przedrostek `okso-`).'
answer: |
  - **a)** Łańcuch główny ma $4$ atomy węgla; numerujemy od końca bliższego grupie $-\text{OH}$ ($\text{C}1$): **2-metylobut-3-en-1-ol**.
  - **b)** Łańcuch główny to pentan ($5$ atomów $\text{C}$); numerujemy od lewej (lokanty $2,3$ zamiast $3,4$), alfabetycznie `bromo-` przed `metylo-`: **2-bromo-3-metylopentan**.
  - **c)** Grupą główną jest aldehyd $-\text{CHO}$ ($\text{C}1$), łańcuch ma $5$ atomów $\text{C}$, a grupa ketonowa przy $\text{C}4$ dostaje przedrostek `okso-`: **4-oksopentanal**.
```

```reveal
title: 'Zadanie 2 – Wszystkie alkohole i etery o wzorze C₄H₁₀O'
prompt: 'Oblicz stopień nienasycenia $L_N$ dla wzoru $\text{C}_4\text{H}_{10}\text{O}$, a następnie wypisz wzory półstrukturalne i nazwy systematyczne **wszystkich** izomerycznych alkoholi (wraz z ich rzędowością) oraz **wszystkich** eterów o tym wzorze.'
hint: 'Sprawdź osobno łańcuch prosty ($4\ \text{C}$) i rozgałęziony ($3\ \text{C} + \text{CH}_3$) dla grupy $-\text{OH}$, a dla eterów podziały łańcuchów $1+3$ (dwa sposoby dla grupy propylowej!) oraz $2+2$.'
answer: |
  Stopień nienasycenia: $L_N = \frac{2\cdot 4 + 2 - 10}{2} = 0$ (wiązania wyłącznie pojedyncze, bez pierścieni).

  **Alkohole (4 izomery):**
  1. $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{OH}$ – **butan-1-ol** (alkohol $1^\circ$)
  2. $\text{CH}_3\text{CH}_2\text{CH(OH)CH}_3$ – **butan-2-ol** (alkohol $2^\circ$)
  3. $(\text{CH}_3)_2\text{CHCH}_2\text{OH}$ – **2-metylopropan-1-ol** (alkohol $1^\circ$)
  4. $(\text{CH}_3)_3\text{COH}$ – **2-metylopropan-2-ol** (alkohol $3^\circ$)

  **Etery (3 izomery):**
  5. $\text{CH}_3-\text{O}-\text{CH}_2\text{CH}_2\text{CH}_3$ – **1-metoksypropan** (eter metylowo-propylowy)
  6. $\text{CH}_3-\text{O}-\text{CH(CH}_3)_2$ – **2-metoksypropan** (eter izopropylowo-metylowy)
  7. $\text{CH}_3\text{CH}_2-\text{O}-\text{CH}_2\text{CH}_3$ – **etoksyetan** (eter dietylowy)

  Łącznie istnieje **7** izomerów konstytucyjnych o wzorze $\text{C}_4\text{H}_{10}\text{O}$.
```

```reveal
title: 'Zadanie 3 – Czytanie wzoru szkieletowego'
prompt: 'Związek opisano jako pochodną o szkielecie: sześcioczłonowy pierścień benzenowy z podstawnikiem $-\text{OH}$ przy $\text{C}1$ i grupą $-\text{CH}_2-\text{CH}_3$ przy $\text{C}4$. Podaj jego wzór sumaryczny, klasę związku oraz nazwę systematyczną.'
hint: 'Pamiętaj, że pierścień benzenowy ma $6$ atomów węgla; dwa podstawniki zajmują dwa miejsca po atomach wodoru, więc w pierścieniu zostają $4$ atomy $\text{H}$.'
steps:
  - eq: '\text{Pierścień:}\ \text{C}_6\text{H}_4,\quad \text{podstawniki:}\ -\text{OH}\ \text{oraz}\ -\text{C}_2\text{H}_5'
    op: 'Sumujemy atomy $\text{C}$, $\text{H}$ i $\text{O}$'
  - eq: '\text{Wzór sumaryczny:}\ \text{C}_8\text{H}_{10}\text{O}'
final: '\text{C}_8\text{H}_{10}\text{O}\quad (\text{4-etylofenol, klasa: fenole})'
result: 'Ponieważ grupa $-\text{OH}$ jest połączona bezpośrednio z pierścieniem benzenowym, związek jest **fenolem** (nie alkoholem!), a jego nazwa systematyczna to **4-etylofenol** (lub *p*-etylofenol).'
```

## 6. Utrwalenie – hierarchia IUPAC i rodzaje izomerii

```order
title: 'Ułóż grupy funkcyjne według MALEJĄCEGO pierwszeństwa IUPAC'
task: 'Ustaw na samej górze grupę o najwyższym priorytecie (wyznaczającą przyrostek), a na samym dole grupę podrzędną.'
items:
  - 'Grupa karboksylowa ($-\text{COOH}$)'
  - 'Grupa aldehydowa ($-\text{CHO}$)'
  - 'Grupa ketonowa ($>\text{C}=\text{O}$)'
  - 'Grupa hydroksylowa ($-\text{OH}$)'
  - 'Grupa aminowa ($-\text{NH}_2$)'
  - 'Podstawnik halogenowy ($-\text{Cl}$)'
```

```match
title: 'Dopasuj parę związków do odpowiedniej relacji'
pairs:
  - left: 'Butan i 2-metylopropan'
    right: 'Izomeria łańcuchowa (szkieletowa)'
  - left: 'Pent-1-en i pent-2-en'
    right: 'Izomeria położenia wiązania wielokrotnego'
  - left: 'Propanal i propanon (aceton)'
    right: 'Izomeria grup funkcyjnych (aldehyd–keton)'
  - left: 'Kwas etanowy i metanian metylu'
    right: 'Izomeria grup funkcyjnych (kwas–ester)'
  - left: 'Metanol i etanol'
    right: 'Homologi (nie są izomerami – różnią się o $-\text{CH}_2-$)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – klasyfikacja, nazewnictwo IUPAC i izomeria konstytucyjna'
questions:
  - question: 'Która nazwa systematyczna IUPAC jest **poprawna** dla związku o wzorze $\text{CH}_3-\text{CH(OH)}-\text{CH}_2-\text{CHO}$?'
    options:
      - text: '3-hydroksybutanal'
        correct: true
      - text: '2-hydroksybutanal'
        feedback: 'Numerację zaczynamy od atomu węgla grupy aldehydowej $-\text{CHO}$ jako $\text{C}1$, więc grupa $-\text{OH}$ leży przy $\text{C}3$, a nie $\text{C}2$.'
      - text: '4-oksobutan-2-ol'
        feedback: 'Grupa aldehydowa $-\text{CHO}$ ma wyższe pierwszeństwo niż hydroksylowa $-\text{OH}$, więc nazwa musi kończyć się na `-al`.'
      - text: '3-hydroksybutan-1-al'
        feedback: 'W aldehydach alifatycznych lokanta `1` przed `-al` nie piszemy, bo grupa $-\text{CHO}$ zawsze jest na końcu łańcucha ($\text{C}1$).'
    explanation: 'W hierarchii IUPAC $-\text{CHO} > -\text{OH}$, więc grupą główną jest aldehyd ($\text{C}1$), łańcuch ma $4$ atomy $\text{C}$ (butanal), a grupa $-\text{OH}$ przy $\text{C}3$ jest przedrostkiem `3-hydroksy-`.'
  - question: 'Która para związków tworzy parę **izomerów grup funkcyjnych**?'
    options:
      - text: 'Kwas propanowy ($\text{CH}_3\text{CH}_2\text{COOH}$) i octan metylu ($\text{CH}_3\text{COOCH}_3$)'
        correct: true
      - text: 'Propan-1-ol i propan-2-ol'
        feedback: 'Oba związki są alkoholami – to izomeria położenia grupy funkcyjnej, a nie grup funkcyjnych.'
      - text: 'Propanal i butanon'
        feedback: 'Propanal ma wzór $\text{C}_3\text{H}_6\text{O}$, a butanon $\text{C}_4\text{H}_8\text{O}$ – to nie są izomery!'
      - text: 'Pentan i cyklopentan'
        feedback: 'Pentan to $\text{C}_5\text{H}_{12}$, a cyklopentan to $\text{C}_5\text{H}_{10}$ – mają różne wzory sumaryczne.'
    explanation: 'Oba związki mają wzór sumaryczny $\text{C}_3\text{H}_6\text{O}_2$, ale należą do różnych klas (kwas karboksylowy i ester).'
  - question: 'Jaką rzędowość ma amina o wzorze $(\text{CH}_3)_3\text{C}-\text{NH}_2$ (2-metylopropano-2-amina)?'
    options:
      - text: 'Pierwszorzędowa ($1^\circ$)'
        correct: true
      - text: 'Trzeciorzędowa ($3^\circ$)'
        feedback: 'Uwaga na pułapkę! Trzeciorzędowy jest atom węgla, ale rzędowość **aminy** określa liczba podstawników przyłączonych bezpośrednio do atomu **azotu**.'
      - text: 'Drugorzędowa ($2^\circ$)'
        feedback: 'Amina drugorzędowa ma wzór ogólny $\text{R}_2\text{NH}$ (dwa podstawniki przy azocie).'
      - text: 'Czwartorzędowa ($4^\circ$)'
        feedback: 'Aminy nie są czwartorzędowe – czwartorzędowe mogą być jedynie kationy amoniowe $\text{R}_4\text{N}^+$.'
    explanation: 'Atom azotu jest połączony tylko z jedną grupą alkilową ($-\text{C(CH}_3)_3$) i dwoma atomami wodoru ($\text{R}-\text{NH}_2$), więc jest to amina pierwszorzędowa.'
  - question: 'Dlaczego nazwa „2-etylopentan” jest **niepoprawna** według reguł IUPAC i jaka jest właściwa nazwa tego alkanu?'
    options:
      - text: 'Nie wybrano najdłuższego łańcucha węglowego (ma on $6$, a nie $5$ atomów $\text{C}$); poprawna nazwa to **3-metyloheksan**.'
        correct: true
      - text: 'Błędnie ponumerowano łańcuch od złego końca; poprawna nazwa to 4-etylopentan.'
        feedback: 'Grupa etylowa przy $\text{C}2$ przedłuża łańcuch główny z $5$ do $6$ atomów węgla!'
      - text: 'Nie istnieje taki związek, ponieważ atom węgla byłby pięciowartościowy.'
        feedback: 'Związek istnieje – jego wzór to $\text{CH}_3-\text{CH(C}_2\text{H}_5)-\text{CH}_2-\text{CH}_2-\text{CH}_3$, tylko nazwa została źle utworzona.'
      - text: 'Poprawna nazwa to 2-metyloheksan.'
        feedback: 'Jeśli pójdziesz od końca grupy etylowej ($\text{C}1\text{–C}2$), to rozgałęzienie $-\text{CH}_3$ wypada przy atomie węgla nr $3$, a nie $2$.'
    explanation: 'Najdłuższy ciągły łańcuch w „2-etylopentanie” liczy $6$ atomów węgla (heksan), z grupą metylową przy atomie $\text{C}3$ – stąd **3-metyloheksan**.'
  - question: 'Ile wynosi stopień nienasycenia $L_N$ związku o wzorze sumarycznym $\text{C}_5\text{H}_8\text{O}$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$1$'
        feedback: 'Dla $c = 5$ i $h = 8$ mamy $L_N = \frac{2\cdot 5 + 2 - 8}{2} = \frac{4}{2} = 2$.'
      - text: '$0$'
        feedback: '$L_N = 0$ odpowiadałoby wzorowi nasyconemu $\text{C}_5\text{H}_{12}\text{O}$.'
      - text: '$3$'
        feedback: 'Atom tlenu nie zmienia wartości stopnia nienasycenia.'
    explanation: 'Podstawiając $c = 5$ i $h = 8$ do wzoru $L_N = \frac{2c+2-h}{2}$, otrzymujemy $L_N = 2$ (np. cykliczny keton cyklopentanon lub nienasycony aldehyd pent-2-enal).'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Klasyfikacja** dzieli związki organiczne na węglowodory, pochodne jednofunkcyjne i wielofunkcyjne; ich budowę zapisujemy wzorami empirycznymi, sumarycznymi, półstrukturalnymi, strukturalnymi i szkieletowymi.
  - **Hierarchia pierwszeństwa grup funkcyjnych IUPAC:** $-\text{COOH} > -\text{COOR} > -\text{CHO} > \;>\text{C}=\text{O} > -\text{OH} > -\text{NH}_2 > \text{C}=\text{C}/\text{C}\equiv\text{C} > -\text{X}, -\text{NO}_2, -\text{R}$. Grupa główna nadaje przyrostek i najniższy lokant.
  - **Izomeria konstytucyjna** (ten sam wzór sumaryczny, inna kolejność połączeń) obejmuje izomerię łańcuchową, położenia (podstawnika/grupy/wiązania wielokrotnego) oraz grup funkcyjnych (alkohole–etery, aldehydy–ketony, kwasy–estry, alkeny–cykloalkany).
  - **Stopień nienasycenia** $L_N = \frac{2c+2+n-h-x}{2}$ natychmiast wskazuje łączną liczbę wiązań $\pi$ i pierścieni, chroniąc przed pominięciem izomerów na maturze.
```
