---
title: "Ropa naftowa, węgiel kamienny, kraking, reforming i liczba oktanowa benzyny"
requirements: ["XIII.11", "XIII.12"]
minutes: 45
status: recenzja
goals:
  - opiszesz zasadę destylacji frakcyjnej ropy naftowej, uporządkujesz główne frakcje według rosnącej temperatury wrzenia i długości łańcucha węglowego oraz wskażesz ich zastosowania,
  - wyjaśnisz różnicę między fizycznym rozdziałem (destylacją) a chemiczną przeróbką ropy naftowej – krakingiem i reformingiem – oraz zapiszesz przykładowe równania obu procesów,
  - zdefiniujesz liczbę oktanową (LO), wyjaśnisz zjawisko spalania stukowego oraz wskażesz nowoczesne sposoby podnoszenia LO benzyny,
  - wymienisz produkty wysokotemperaturowej pirolizy (koksowania) węgla kamiennego oraz wyjaśnisz ich znaczenie w hutnictwie i przemyśle chemicznym.
keywords: [ropa naftowa, destylacja frakcyjna, mazut, kraking termiczny, kraking katalityczny, reforming, izomeryzacja, aromatyzacja, liczba oktanowa, izooktan, n-heptan, spalanie stukowe, piroliza węgla kamiennego, koks, smoła węglowa, gaz koksowniczy]
---

## Dlaczego z beczki ropy nie wystarcza benzyny – i dlaczego prosta benzyna niszczy silnik?

Surowa ropa naftowa po samej destylacji daje zaledwie około **15–20% benzyny**, podczas gdy transport potrzebuje jej ponad dwukrotnie więcej. Co gorsza, benzyna z prostej destylacji (tzw. benzyna pierwotna) składa się głównie z prostych, nierozgałęzionych alkanów, których **liczba oktanowa wynosi zaledwie 40–60** – wlanie takiego paliwa do nowoczesnego silnika skończyłoby się gwałtownym spalaniem stukowym i zniszczeniem tłoków. Dlatego współczesna rafineria to nie tylko fizyczna rozdzielnia, lecz potężna fabryka chemiczna, która „tnie” zbyt długie łańcuchy (**kraking**) i „przebudowuje” proste węglowodory w rozgałęzione oraz aromatyczne (**reforming**).

```recap
title: Zanim zaczniesz – odśwież podstawy paliw kopalnych
prompt: Jeśli chcesz szybko przypomnieć sobie pochodzenie ropy i węgla, podstawy destylacji lub etykiety paliwowe ze stacji benzynowych, zajrzyj do zakładek.
tabs:
  - label: Destylacja ropy (podstawy)
    text: 'Destylacja frakcyjna jest procesem fizycznym wykorzystującym różnicę temperatur wrzenia składników ropy.'
    link: /lekcja/pp2025-sp-8-chemia/paliwa-kopalne-i-destylacja-ropy
    linkLabel: Wróć do podstaw destylacji ropy
  - label: Paliwa i etykiety E10, B7, LO
    text: 'Liczba oktanowa na dystrybutorze (95, 98) określa odporność benzyny na spalanie stukowe, a nie jej „moc energetyczną”.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/paliwa-liczba-oktanowa-i-dystrybutory
    linkLabel: Przypomnij sobie praktykę paliwową
  - label: Katalizatory samochodowe
    text: 'Trójdrożne katalizatory spalin usuwają $\text{CO}$, $\text{NO}_x$ i niespalone węglowodory – ale ulegają nieodwracalnemu zatruciu przez związki ołowiu i siarki!'
    link: /lekcja/pp2025-sp-8-chemia/klimat-katalizatory-i-oze
    linkLabel: Odśwież działanie katalizatorów spalin
```

## Destylacja frakcyjna ropy naftowej (proces fizyczny)

**Ropa naftowa** to ciekła mieszanina setek węglowodorów (głównie alkanów, cykloalkanów i arenów) z niewielką domieszką związków siarki, azotu i tlenu. Pierwszym etapem przeróbki (po odsoleniu i odwodnieniu) jest **destylacja frakcyjna pod ciśnieniem atmosferycznym** w wysokiej kolumnie rektyfikacyjnej (wieży destylacyjnej).

Pamiętaj o kluczowej zależności fizykochemicznej: **im dłuższy łańcuch węglowy (większa masa molowa), tym silniejsze oddziaływania van der Waalsa i tym wyższa temperatura wrzenia ($T_w$)**. W kolumnie temperatura maleje ku górze – najlżejsze węglowodory wędrują aż na szczyt, a najcięższe skraplają się nisko lub w ogóle nie parują.

```scene
model: chemia/wieza-destylacyjna-i-spalanie
title: 'Wieża destylacyjna: rozdział frakcji ropy naftowej według temperatury wrzenia'
caption: 'Przesuń suwak temperatury wrzenia składnika albo uruchom proces. Na dole kolumny panuje ok. 350 °C, na szczycie poniżej 40 °C.'
height: 460
params: { widok: wieza }
controls:
  - { id: twrz, label: Temperatura wrzenia składnika, type: slider, min: -40, max: 450, step: 10, value: 120, unit: "°C" }
steps:
  - title: Piec rurowy (350–400 °C bez tlenu)
    text: 'Oczyszczoną ropę ogrzewa się w piecu do ok. $350\text{–}400\ ^\circ\text{C}$ bez dostępu powietrza (żeby nie doszło do zapłonu ani niekontrolowanego rozkładu).'
    state: { twrz: 120, skladnik: false }
    focus: piec
  - title: Gradient temperatury w kolumnie
    text: 'Pary wędrują w górę przez kolejne półki dzwonowe. Na każdej wyższej półce temperatura jest niższa – składnik skrapla się tam, gdzie temperatura spada poniżej jego $T_w$.'
    state: { twrz: 120, skladnik: false }
    focus: termometr
  - title: Frakcja benzyn (ok. 40–180 °C, C₅–C₁₂)
    text: 'Węglowodór o $T_w = 120\ ^\circ\text{C}$ (np. oktan) skrapla się wysoko w wieży, w strefie benzyn. Taka benzyna pierwotna ma jednak za niską liczbę oktanową i trafia do reformingu.'
    state: { twrz: 120, skladnik: true }
  - title: Frakcja olejów napędowych (ok. 250–350 °C, C₁₄–C₂₀)
    text: 'Cięższe węglowodory (np. heksadekan, $T_w \approx 287\ ^\circ\text{C}$) skraplają się nisko jako olej napędowy (paliwo do silników Diesla) oraz surowiec do krakingu.'
    state: { twrz: 300, skladnik: true }
  - title: Gaz rafineryjny na szczycie i mazut na dnie
    text: 'Węglowodory $\text{C}_1\text{–}\text{C}_4$ ($T_w < 40\ ^\circ\text{C}$) uchodzą szczytem jako gaz rafineryjny. Nielotna pozostałość na dnie ($> \text{C}_{20}$) to **mazut**, który poddaje się **destylacji próżniowej**.'
    state: { twrz: 0, skladnik: true }
  - title: Proces fizyczny, a nie chemiczny
    text: 'Kliknij „Podgrzej ropę”. Podczas destylacji frakcyjnej **nie zrywają się wiązania kowalencyjne $\text{C}-\text{C}$** – następuje wyłącznie fizyczny rozdział mieszaniny na frakcje.'
    state: { twrz: 120, skladnik: false }
  - title: Twoja kolej
    text: 'Sprawdź na suwaku, na którą półkę trafi dodekan ($T_w \approx 216\ ^\circ\text{C}$), a gdzie zatrzyma się heptan ($T_w \approx 98\ ^\circ\text{C}$).'
    state: { twrz: 120, skladnik: true }
parts:
  - id: piec
    name: Piec rurowy
    text: 'Ogrzewa surową ropę do $350\text{–}400\ ^\circ\text{C}$, przeprowadzając lotne frakcje w stan pary.'
  - id: kolumna
    name: Kolumna rektyfikacyjna
    text: 'System półek zapewniający wielokrotne skraplanie i odparowywanie – dzięki temu rozdział na frakcje jest dokładny.'
  - id: termometr
    name: Rozkład temperatur
    text: 'Temperatura maleje ku górze od ok. $350\ ^\circ\text{C}$ na dole do $< 40\ ^\circ\text{C}$ na szczycie.'
  - id: gaz
    name: Gaz rafineryjny (C₁–C₄)
    text: 'Metan, etan, propan, butan. Paliwo opałowe, LPG (propan-butan) oraz surowiec petrochemiczny.'
  - id: benzyny
    name: Benzyny i ligroina (C₅–C₁₂)
    text: 'Zakres $T_w$ ok. $40\text{–}180\ ^\circ\text{C}$. Paliwo do silników iskrowych (po uszlachetnieniu), rozpuszczalnik (benzyna ekstrakcyjna), surowiec do pirolizy olefinowej.'
  - id: nafty
    name: Nafty (C₁₀–C₁₆)
    text: 'Zakres $T_w$ ok. $180\text{–}250\ ^\circ\text{C}$. Paliwo lotnicze do silników odrzutowych (kerozyna), rozpuszczalniki.'
  - id: oleje
    name: Oleje napędowe (C₁₄–C₂₀)
    text: 'Zakres $T_w$ ok. $250\text{–}350\ ^\circ\text{C}$. Paliwo do silników wysokoprężnych (Diesla), olej opałowy, surowiec do krakingu.'
  - id: mazut
    name: Mazut (> C₂₀)
    text: 'Pozostałość podestylacyjna ($T_w > 350\ ^\circ\text{C}$). W destylacji pod zmniejszonym ciśnieniem (próżniowej) daje oleje smarowe, wazelinę, parafinę i gudron (asfalt drogowy).'
  - id: skladnik
    name: Badany składnik
    text: 'Pokazuje wysokość skraplania odpowiadającą ustawionej temperaturze wrzenia.'
```

```callout
kind: wskazowka
title: 'Dlaczego mazut destyluje się pod zmniejszonym ciśnieniem (próżniowo)?'
text: 'Powyżej $350\text{–}400\ ^\circ\text{C}$ ciężkie węglowodory z mazutu zaczynają ulegać niepożądanemu rozkładowi termicznemu (zwęglaniu). Obniżenie ciśnienia (destylacja próżniowa) znacznie **obniża temperaturę wrzenia** cieczy, pozwalając wydzielić z mazutu cenne oleje smarowe, parafinę, wazelinę oraz pozostałość – **gudron** (wykorzystywany do produkcji asfaltu).'
```

## Chemiczna przeróbka ropy: kraking i reforming

Aby zwiększyć ilość benzyny i poprawić jej odporność na spalanie stukowe, cięższe frakcje oraz benzynę pierwotną poddaje się procesom **chemicznym** (w których zrywają się i tworzą nowe wiązania $\text{C}-\text{C}$ oraz $\text{C}-\text{H}$):

### 1. Kraking (rozkład długich łańcuchów na krótsze)

**Kraking** (ang. *cracking* – pękanie) polega na rozrywaniu wiązań $\text{C}-\text{C}$ w długołańcuchowych alkanach z cięższych frakcji (oleju napędowego, mazutu) na **krótszy alkan** (mieszczący się we frakcji benzynowej) oraz **alken** (albo kilka krótszych cząsteczek):

$$
\text{C}_{16}\text{H}_{34} \xrightarrow{T,\ p\ (\text{lub kat.})} \text{C}_8\text{H}_{18} + \text{C}_8\text{H}_{16}
$$

$$
\text{C}_{10}\text{H}_{22} \xrightarrow{T,\ \text{kat.}} \text{C}_7\text{H}_{16} + \text{CH}_2=\text{CH}-\text{CH}_3
$$

Wyróżniamy dwa główne warianty krakingu:
- **Kraking termiczny** ($T \approx 500\text{–}700\ ^\circ\text{C}$, podwyższone ciśnienie, bez katalizatora; mechanizm rodnikowy) – daje głównie proste alkany i dużą ilość lekkich alkenów (etenu, propenu) cennych do produkcji tworzyw sztucznych (PE, PP).
- **Kraking katalityczny** ($T \approx 450\text{–}500\ ^\circ\text{C}$, niższe ciśnienie, katalizatory **glinokrzemianowe / zeolity**; mechanizm karbokationowy) – zachodzi łagodniej i oprócz skracania łańcucha sprzyja powstawaniu **alkanów rozgałęzionych oraz cyklicznych/aromatycznych**, dzięki czemu benzyna z krakingu katalitycznego ma znacznie wyższą liczbę oktanową!

### 2. Reforming katalityczny (przebudowa szkieletu węglowego)

**Reforming** (ang. *reforming* – przekształcanie) prowadzi się w obecności katalizatorów platynowych ($\text{Pt}$ na nośniku $\text{Al}_2\text{O}_3$, $T \approx 500\ ^\circ\text{C}$) na frakcji benzyny pierwotnej. Jego celem **nie jest zmiana długości łańcucha**, lecz radykalna zmiana kształtu cząsteczek na takie, które mają wysoką liczbę oktanową. W reformingu zachodzą trzy kluczowe reakcje:

1. **Izomeryzacja** (zamiana alkanu nierozgałęzionego w izomer silnie rozgałęziony):

$$
\text{CH}_3-(\text{CH}_2)_4-\text{CH}_3 \xrightarrow{\text{kat.},\ T} \text{CH}_3-\text{C}(\text{CH}_3)_2-\text{CH}_2-\text{CH}_3 \quad (\text{2,2-dimetylobutan})
$$

2. **Dehydrocyklizacja i aromatyzacja** (zamiana alkanu prostego w aren z wydzieleniem cennego wodoru!):

$$
\text{C}_6\text{H}_{14} \ (\text{heksan}) \xrightarrow{\text{Pt},\ T,\ p} \text{C}_6\text{H}_6 \ (\text{benzen}) + 4\,\text{H}_2
$$

$$
\text{C}_7\text{H}_{16} \ (\text{heptan}) \xrightarrow{\text{Pt},\ T,\ p} \text{C}_6\text{H}_5\text{CH}_3 \ (\text{toluen}) + 4\,\text{H}_2
$$

3. **Odwodornienie cykloalkanów do arenów:**

$$
\text{C}_6\text{H}_{12} \ (\text{cykloheksan}) \xrightarrow{\text{Pt},\ T} \text{C}_6\text{H}_6 \ (\text{benzen}) + 3\,\text{H}_2
$$

Powstający w reformingu gazowy wodór ($\text{H}_2$) wykorzystuje się w samej rafinerii do **hydroodsiarczania** paliw (usuwania siarki jako $\text{H}_2\text{S}$, żeby zapobiec kwaśnym opadom i zatruwaniu katalizatorów).

## Spalanie stukowe i liczba oktanowa (LO)

W silniku spalinowym z zapłonem iskrowym (benzynowym) mieszanka paliwowo-powietrzna jest najpierw sprężana przez tłok, a następnie zapalana przez iskrę ze świecy – płomień powinien rozchodzić się płynnie. Jeśli paliwo ma zbyt niską odporność na samozapłon, część sprężonej mieszanki wybucha samorzutnie przed dotarciem czoła płomienia – to **spalanie stukowe** (detonacyjne), objawiające się metalicznym stukiem, spadkiem mocy, przegrzewaniem i mechanicznym niszczeniem silnika.

```callout
kind: definicja
title: Liczba oktanowa (LO)
text: |
  **Liczba oktanowa (LO)** to bezwymiarowa miara odporności benzyny na spalanie stukowe. Wyznacza się ją w silniku wzorcowym przez porównanie z mieszaniną dwóch wzorców:
  - **izooktanu** (2,2,4-trimetylopentanu) – silnie rozgałęzionego alkanu bardzo odpornego na spalanie stukowe, któremu przypisano umownie **$\text{LO} = 100$**;
  - **n-heptanu** (heptanu o prostym łańcuchu) – bardzo łatwo ulegającego spalaniu stukowemu, któremu przypisano **$\text{LO} = 0$**.

  Benzyna o **$\text{LO} = 95$** wykazuje taką samą odporność na spalanie stukowe jak mieszanina **$95\%$ objętościowych izooktanu i $5\%$ objętościowych n-heptanu** (co nie oznacza, że zawiera $95\%$ izooktanu!).
```

### Jak zwiększa się liczbę oktanową benzyny?

Im bardziej **rozgałęziony** jest łańcuch alkanu albo im więcej **arenów** (i niektórych alkenów) zawiera benzyna, tym wyższa jest jej liczba oktanowa (dla samego toluenu czy etanolu $\text{LO} > 100$!). W praktyce LO podnosi się na dwa sposoby:

1. **Przebudowa składu węglowodorowego:** **reforming katalityczny** (izomeryzacja + aromatyzacja), **kraking katalityczny** oraz **alkilowanie** izobutanu alkenami.
2. **Dodatki przeciwstukowe (tlenowe):** współcześnie dodaje się związki tlenowe o wysokiej LO (> 100), takie jak etery **MTBE** (eter *tert*-butylowo-metylowy), **ETBE** (eter *tert*-butylowo-etylowy) oraz **bioetanol** (np. benzyna E10 zawiera do $10\%$ obj. etanolu).

```callout
kind: uwaga
title: 'Dlaczego zakazano benzyny ołowiowej (tetraetyloołowiu)?'
text: 'W XX wieku popularnym i tanim środkiem przeciwstukowym był **tetraetyloołów** $\text{Pb}(\text{C}_2\text{H}_5)_4$. Został jednak wycofany na całym świecie z dwóch powodów: po pierwsze emitowany ze spalinami **ołów jest silną neurotoksyną** kumulującą się w organizmie (szczególnie groźną dla dzieci), po drugie związki ołowiu **nieodwracalnie zatruwają katalizatory spalin**.'
```

## Wysokotemperaturowa piroliza (koksowanie) węgla kamiennego

Ropa naftowa nie jest jedynym kopalnym źródłem węglowodorów aromatycznych. W koksowniach przeprowadza się **wysokotemperaturową pirolizę (odgazowanie, suchą destylację) węgla kamiennego** – ogrzewanie rozdrobnionego węgla w piecach koksowniczych do temperatury ok. **$900\text{–}1100\ ^\circ\text{C}$ całkowicie bez dostępu powietrza** (żeby węgiel się nie spalił, lecz uległ termicznemu rozkładowi).

| Produkt pirolizy węgla kamiennego | Stan skupienia i główny skład chemiczny | Najważniejsze zastosowania |
|---|---|---|
| **Koks** (ok. 70–80% masy) | porowate, szaroczarne ciało stałe; niemal czysty pierwiastek węgiel ($\text{C}$, ok. $90\text{–}98\%$) | **reduktor i paliwo w wielkich piecach hutniczych** (wytop żelaza z rud), produkcja karbidu ($\text{CaC}_2$) i gazu syntezowego |
| **Gaz koksowniczy** | mieszanina gazów: głównie **$\text{H}_2$** (ok. 50–60%), **$\text{CH}_4$** (ok. 25%), **$\text{CO}$** (ok. 6–8%), $\text{N}_2$, $\text{CO}_2$ | paliwo gazowe (opał w koksowniach i hutach), źródło wodoru do syntez chemicznych |
| **Woda pogazowa (amoniakalna)** | wodny roztwór **$\text{NH}_3$**, soli amonowych (węglanów, siarczków, cyjanków) i śladów fenoli | surowiec do produkcji **nawozów azotowych** (np. siarczanu(VI) amonu $(\text{NH}_4)_2\text{SO}_4$) po oczyszczeniu |
| **Smoła węglowa** | gęsta, czarna ciecz bogata w **związki aromatyczne**: benzen, toluen, ksyleny, **fenole**, naftalen, antracen oraz pak | po destylacji frakcyjnej – niezwykle cenny surowiec przemysłu chemicznego (barwniki, leki, żywice fenolowe, impregnaty, elektrody węglowe z paku) |

## Przykłady obliczeniowe i problemowe

```derivation
title: Przykład 1 – Analiza stechiometryczna równania krakingu
intro: 'Podczas krakingu katalitycznego $1\ \text{mola}$ alkanu $\mathbf{X}$ o masie molowej $198\ \text{g/mol}$ powstały w stosunku molowym $1:1$ dwa węglowodory: rozgałęziony alkan $\mathbf{Y}$ o nazwie 2,2,4-trimetylopentan oraz prosty alken $\mathbf{Z}$. Wyznacz wzory sumaryczne związków $\mathbf{X}$, $\mathbf{Y}$ i $\mathbf{Z}$ oraz zapisz równanie tej reakcji.'
task: 'M(\mathbf{X}) = 198\ \text{g/mol},\ \mathbf{Y} = \text{izooktan} \implies \text{równanie krakingu}'
idea: 'Ze wzoru ogólnego alkanów $14n + 2 = 198$ wyznacz liczbę atomów węgla w substracie $\mathbf{X}$, a następnie z prawa zachowania liczby atomów odejmij wzór izooktanu ($\text{C}_8\text{H}_{18}$), otrzymując alken $\mathbf{Z}$.'
steps:
  - eq: '12n + (2n + 2) = 198 \implies 14n = 196 \implies n = 14'
    op: 'Zapisujemy wzór sumaryczny substratu $\mathbf{X}$ (tetradekan)'
  - eq: '\mathbf{X}: \text{C}_{14}\text{H}_{30}'
    op: 'Zapisujemy wzór sumaryczny 2,2,4-trimetylopentanu ($\mathbf{Y}$)'
    why: 'Łańcuch pentanu ma $5$ atomów C, a trzy grupy metylowe dodają $3$ atomy C – łącznie $8$ atomów C, więc wzór alkanu to $\text{C}_8\text{H}_{18}$.'
  - eq: '\mathbf{Y}: \text{C}_8\text{H}_{18}'
    op: 'Z bilansu atomów węgla i wodoru wyznaczamy wzór alkenu $\mathbf{Z}$'
  - eq: '\text{C}_{14}\text{H}_{30} \xrightarrow{\text{kat.},\ T} \text{C}_8\text{H}_{18} + \text{C}_6\text{H}_{12}'
final: '\mathbf{X} = \text{C}_{14}\text{H}_{30},\quad \mathbf{Y} = \text{C}_8\text{H}_{18},\quad \mathbf{Z} = \text{C}_6\text{H}_{12}\ (\text{heksen})'
```

```derivation
title: Przykład 2 – Bilans wodoru w procesie reformingu (aromatyzacji)
intro: 'W rafinerii poddano aromatyzacji (reformingowi katalitycznemu) $50{,}0\ \text{kg}$ czystego heptanu ($\text{C}_7\text{H}_{16}$, $M = 100{,}0\ \text{g/mol}$) z wydajnością $80\%$, otrzymując toluen i wodór. Oblicz masę otrzymanego toluenu ($M = 92{,}0\ \text{g/mol}$) oraz objętość wydzielonego wodoru w warunkach normalnych.'
task: 'm(\text{C}_7\text{H}_{16}) = 50{,}0\ \text{kg},\ W = 80\% \implies m(\text{toluen}),\ V(\text{H}_2)'
idea: 'Zapisz zbilansowane równanie aromatyzacji heptanu ($\text{C}_7\text{H}_{16} \to \text{C}_7\text{H}_8 + 4\,\text{H}_2$), wyznacz liczbę moli przereagowanego heptanu (uwzględniając $80\%$) i odczytaj mole obu produktów.'
steps:
  - eq: '\text{C}_7\text{H}_{16} \xrightarrow{\text{Pt},\ T,\ p} \text{C}_6\text{H}_5\text{CH}_3 + 4\,\text{H}_2'
    op: 'Obliczamy liczbę moli początkową i przereagowaną heptanu ($50{,}0\ \text{kg} = 50\,000\ \text{g}$)'
  - eq: 'n_{\text{pocz}}(\text{C}_7\text{H}_{16}) = \frac{50\,000\ \text{g}}{100{,}0\ \text{g/mol}} = 500\ \text{mol}'
    op: 'Uwzględniamy wydajność procesu równą $80\%$'
  - eq: 'n_{\text{przer}}(\text{C}_7\text{H}_{16}) = 500\ \text{mol} \cdot 0{,}80 = 400\ \text{mol}'
    op: 'Obliczamy masę toluenu (stosunek molowy $1:1$) i liczbę moli wodoru (stosunek $1:4$)'
  - eq: 'm(\text{C}_6\text{H}_5\text{CH}_3) = 400\ \text{mol} \cdot 92{,}0\ \text{g/mol} = 36\,800\ \text{g} = 36{,}8\ \text{kg}'
    op: 'Obliczamy objętość wodoru w warunkach normalnych ($V_m = 22{,}4\ \text{dm}^3/\text{mol}$)'
    why: 'Z każdego $1\ \text{mola}$ przereagowanego heptanu powstają aż $4\ \text{mole}$ $\text{H}_2$ (16 atomów H w heptanie minus 8 atomów H w toluenie daje 8 atomów H = $4\,\text{H}_2$).'
  - eq: 'V(\text{H}_2) = (4 \cdot 400\ \text{mol}) \cdot 22{,}4\ \text{dm}^3/\text{mol} = 1600 \cdot 22{,}4\ \text{dm}^3 = 35\,840\ \text{dm}^3 = 35{,}84\ \text{m}^3'
final: 'm(\text{toluen}) = 36{,}8\ \text{kg}, \quad V(\text{H}_2) = 35{,}84\ \text{m}^3'
```

## Zadania maturalne i ćwiczenia utrwalające

```order
title: Kolejność odbioru frakcji ropy naftowej od szczytu do dna kolumny
task: 'Ułóż frakcje ropy naftowej w kolejności rosnącej temperatury wrzenia (od odbieranej najwyżej w wieży do pozostającej na dnie).'
items:
  - 'Gaz rafineryjny ($\text{C}_1\text{–}\text{C}_4$, $T_w < 40\ ^\circ\text{C}$)'
  - 'Benzyny ($\text{C}_5\text{–}\text{C}_{12}$, ok. $40\text{–}180\ ^\circ\text{C}$)'
  - 'Nafty ($\text{C}_{10}\text{–}\text{C}_{16}$, ok. $180\text{–}250\ ^\circ\text{C}$)'
  - 'Oleje napędowe ($\text{C}_{14}\text{–}\text{C}_{20}$, ok. $250\text{–}350\ ^\circ\text{C}$)'
  - 'Mazut ($> \text{C}_{20}$, pozostałość podestylacyjna)'
```

```match
title: Połącz proces lub produkt z jego główną cechą
pairs:
  - { left: 'Destylacja frakcyjna ropy', right: 'Proces **fizyczny** – rozdział mieszaniny dzięki różnicy temperatur wrzenia' }
  - { left: 'Kraking', right: 'Proces **chemiczny** – rozkład długich alkanów na krótsze alkany i alkeny' }
  - { left: 'Reforming katalityczny', right: 'Proces **chemiczny** – izomeryzacja i aromatyzacja podnoszące LO benzyny' }
  - { left: 'Koks', right: 'Stały produkt pirolizy węgla kamiennego (ok. $95\%\ \text{C}$), reduktor w hutnictwie' }
  - { left: 'Smoła węglowa', right: 'Ciekły produkt pirolizy węgla bogaty w areny (benzen, toluen, naftalen) i fenole' }
```

```reveal
title: Ćwiczenie 1 – Rozróżnianie benzyny z prostej destylacji i z krakingu w probówce
prompt: 'W dwóch nieopisanych kolbach znajdują się dwie próbki paliwa: benzyna otrzymana wyłącznie z **destylacji frakcyjnej** (zawierająca głównie alkany i cykloalkany) oraz benzyna po procesie **krakingu termicznego**. Zaproponuj proste doświadczenie chemiczne z użyciem wody bromowej (w ciemności), które pozwoli odróżnić obie próbki, i wyjaśnij przyczynę różnicy obserwacji.'
hint: 'Przypomnij sobie równanie krakingu: co zawsze powstaje obok krótszego alkanu przy rozrywaniu długiego łańcucha węglowego?'
answer: |
  Do obu probówek dodajemy w ciemności (w temperaturze pokojowej) niewielką objętość **wody bromowej** i energicznie wstrząsamy:
  - **Benzyna z krakingu termicznego:** woda bromowa **odbarwia się**, ponieważ produktami krakingu obok krótszych alkanów są **alkeny** (z wiązaniem podwójnym $\text{C}=\text{C}$), które natychmiast ulegają reakcji addycji elektrofilowej z bromem.
  - **Benzyna z destylacji frakcyjnej:** woda bromowa **nie ulega odbarwieniu** (następuje jedynie ekstrakcja bromu do górnej warstwy węglowodorowej), gdyż w surowej ropie praktycznie nie występują alkeny, lecz węglowodory nasycone (alkany, cykloalkany) i ewentualnie areny, które nie odbarwiają wody bromowej w ciemności.
```

```reveal
title: Ćwiczenie 2 – Zapisz równania trzech reakcji podnoszących liczbę oktanową heksanu
prompt: 'Heksan ($\text{CH}_3-(\text{CH}_2)_4-\text{CH}_3$) ma bardzo niską liczbę oktanową ($\text{LO} \approx 25$). Zapisz równania dwóch różnych reakcji reformingu przekształcających heksan w związki o znacznie wyższej liczbie oktanowej: a) izomeryzacji do najbardziej rozgałęzionego izomeru $\text{C}_6\text{H}_{14}$ (podaj jego nazwę IUPAC), b) dehydrocyklizacji z aromatyzacją do benzenu.'
hint: 'Najbardziej rozgałęzionym izomerem heksanu jest cząsteczka z czterowęglowym łańcuchem głównym i dwiema grupami metylowymi.'
parts:
  - label: 'a) Izomeryzacja heksanu'
    task: '\text{C}_6\text{H}_{14}\ (\text{prosty}) \xrightarrow{\text{kat.},\ T} \text{izomer silnie rozgałęziony}'
    idea: 'Przebuduj prosty łańcuch sześciowęglowy w łańcuch butanu z dwiema grupami metylowymi przy C-2 (lub przy C-2 i C-3).'
    steps:
      - eq: '\text{CH}_3-(\text{CH}_2)_4-\text{CH}_3 \xrightarrow{\text{kat.},\ T} \text{CH}_3-\text{C}(\text{CH}_3)_2-\text{CH}_2-\text{CH}_3\quad (\text{lub } (\text{CH}_3)_2\text{CH}-\text{CH}(\text{CH}_3)_2)'
    final: '\text{2,2-dimetylobutan (lub 2,3-dimetylobutan)}'
  - label: 'b) Aromatyzacja heksanu'
    task: '\text{C}_6\text{H}_{14} \xrightarrow{\text{Pt},\ T,\ p} \text{benzen} + \text{H}_2'
    idea: 'Zamknij łańcuch w pierścień benzenowy i zbilansuj wydzielony wodór ($14 - 6 = 8$ atomów H, czyli $4\,\text{H}_2$).'
    steps:
      - eq: '\text{C}_6\text{H}_{14} \xrightarrow{\text{Pt},\ T,\ p} \text{C}_6\text{H}_6 + 4\,\text{H}_2'
    final: '\text{C}_6\text{H}_{14} \xrightarrow{\text{Pt},\ T,\ p} \text{C}_6\text{H}_6 + 4\,\text{H}_2'
```

## Sprawdź się

```quiz
title: Sprawdź się – ropa naftowa, kraking, reforming i piroliza węgla
questions:
  - question: 'Które z poniższych stwierdzeń prawidłowo opisuje różnicę między destylacją frakcyjną ropy a krakingiem?'
    options:
      - text: 'Destylacja frakcyjna jest procesem fizycznym (rozdziela istniejące składniki wg $T_w$), a kraking jest procesem chemicznym (rozrywa wiązania $\text{C}-\text{C}$ długich alkanów).'
        correct: true
      - text: 'Oba procesy są przemianami fizycznymi, różniącymi się jedynie użytym ciśnieniem.'
        feedback: 'Podczas krakingu powstają nowe związki chemiczne (krótsze alkany i alkeny), więc jest to proces chemiczny.'
      - text: 'Destylacja frakcyjna zamienia długie łańcuchy w krótkie, a kraking oddziela asfalt od benzyny.'
        feedback: 'Jest dokładnie odwrotnie: destylacja tylko rozdziela frakcje, a kraking skraca długie łańcuchy.'
      - text: 'W obu procesach powstaje koks i gaz koksowniczy.'
        feedback: 'Koks i gaz koksowniczy to produkty wysokotemperaturowej pirolizy węgla kamiennego, nie przeróbki ropy.'
    explanation: 'Destylacja wykorzystuje różnice temperatur wrzenia bez zrywania wiązań kowalencyjnych, natomiast kraking polega na rozkładzie długich cząsteczek na krótsze.'
  - question: 'Co oznacza zapis, że dana benzyna ma **liczbę oktanową równą 98** ($\text{LO} = 98$)?'
    options:
      - text: 'Jej odporność na spalanie stukowe jest taka sama jak mieszaniny wzorcowej złożonej z $98\%$ obj. izooktanu i $2\%$ obj. n-heptanu.'
        correct: true
      - text: 'Benzyna składa się w $98\%$ masowych z czystego oktanu ($\text{C}_8\text{H}_{18}$).'
        feedback: 'LO to wskaźnik porównawczy odporności na spalanie stukowe – benzyna 98 jest mieszaniną wielu węglowodorów (rozgałęzionych, arenów, dodatków tlenowych), a nie czystym oktanem (n-oktan ma zresztą ujemną LO!).'
      - text: 'Podczas spalania w silniku uwalnia dokładnie o $98\%$ więcej ciepła niż olej napędowy.'
        feedback: 'Liczba oktanowa nie mierzy wartości opałowej paliwa, lecz odporność na niekontrolowany samozapłon.'
      - text: 'Została oczyszczona w $98\%$ ze związków siarki i ołowiu.'
        feedback: 'Zawartość siarki regulują osobne normy czystości paliw, niezależne od LO.'
    explanation: 'Skala oktanowa opiera się na wzorcach: izooktan (2,2,4-trimetylopentan) ma $\text{LO} = 100$, a n-heptan $\text{LO} = 0$.'
  - question: 'Które z poniższych równań ilustruje proces **reformingu (aromatyzacji)**, a nie krakingu?'
    options:
      - text: '$\text{C}_7\text{H}_{16} \xrightarrow{\text{Pt},\ T,\ p} \text{C}_6\text{H}_5\text{CH}_3 + 4\,\text{H}_2$'
        correct: true
      - text: '$\text{C}_{12}\text{H}_{26} \xrightarrow{T,\ \text{kat.}} \text{C}_7\text{H}_{16} + \text{C}_5\text{H}_{10}$'
        feedback: 'Rozpad dodekanu na heptan i penten to klasyczny kraking.'
      - text: '$\text{C}_{16}\text{H}_{34} \xrightarrow{T,\ p} \text{C}_8\text{H}_{18} + \text{C}_8\text{H}_{16}$'
        feedback: 'Rozpad heksadekanu na krótszy alkan i alken to kraking.'
      - text: '$\text{CH}_2=\text{CH}_2 + \text{H}_2 \xrightarrow{\text{Ni}} \text{CH}_3-\text{CH}_3$'
        feedback: 'To jest reakcja uwodornienia alkenu, nie reforming.'
    explanation: 'W reformingu liczba atomów węgla w szkielecie nie ulega skróceniu – prosty heptan przekształca się w aromatyczny toluen z wydzieleniem wodoru.'
  - question: 'Jakie są cztery główne produkty wysokotemperaturowej pirolizy (odgazowania) węgla kamiennego bez dostępu powietrza?'
    options:
      - text: 'koks, gaz koksowniczy, woda pogazowa (amoniakalna) i smoła węglowa'
        correct: true
      - text: 'gaz rafineryjny, benzyna, nafta i mazut'
        feedback: 'To są frakcje destylacji ropy naftowej, a nie produkty pirolizy węgla kamiennego.'
      - text: 'tlenek węgla(IV), woda, popiół i sadza'
        feedback: 'To produkty spalania węgla z dostępem powietrza – piroliza zachodzi ściśle **bez dostępu powietrza**!'
      - text: 'koks, ropa naftowa, gaz ziemny i asfalt'
        feedback: 'Ropa naftowa i gaz ziemny są osobnymi surowcami kopalnymi, nie produktami koksowania węgla.'
    explanation: 'Ogrzewanie węgla kamiennego do ok. $1000\ ^\circ\text{C}$ bez tlenu daje stały koks, gaz koksowniczy ($\text{H}_2, \text{CH}_4, \text{CO}$), wodę pogazową i bogatą w areny smołę węglową.'
  - question: 'Która frakcja ropy naftowej stanowi główne paliwo do samolotów odrzutowych?'
    options:
      - text: 'nafta (kerozyna)'
        correct: true
      - text: 'gaz rafineryjny'
        feedback: 'Gaz rafineryjny to frakcja $\text{C}_1\text{–}\text{C}_4$ (LPG, butle gazowe).'
      - text: 'mazut'
        feedback: 'Mazut to ciężka pozostałość z dna wieży, przerabiana na oleje smarowe i asfalt.'
      - text: 'benzyna pierwotna'
        feedback: 'Benzyna służy do silników iskrowych (samochody osobowe, małe samoloty tłokowe), natomiast silniki odrzutowe spalają frakcję nafty.'
    explanation: 'Paliwo lotnicze (Jet A-1, kerozyna) wytwarza się z frakcji naftowej ($T_w$ ok. $180\text{–}250\ ^\circ\text{C}$).'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Destylacja frakcyjna ropy naftowej** to proces fizyczny rozdzielający ropę według rosnącej temperatury wrzenia (od góry do dołu kolumny): **gaz rafineryjny $\to$ benzyny $\to$ nafty $\to$ oleje napędowe $\to$ mazut** (przerabiany dalej metodą destylacji próżniowej).
  - **Kraking** (termiczny lub katalityczny na zeolitach) rozbija długie alkany na krótszy alkan (frakcja benzynowa) i alken, zwiększając uzysk benzyny i surowców petrochemicznych.
  - **Reforming katalityczny** ($\text{Pt}$, wysoka $T$) przebudowuje proste alkany z benzyny pierwotnej w **alkany rozgałęzione (izomeryzacja)** i **areny (aromatyzacja + $\text{H}_2$)**, radykalnie podnosząc liczbę oktanową.
  - **Liczba oktanowa (LO)** określa odporność benzyny na spalanie stukowe względem **izooktanu ($\text{LO} = 100$)** i **n-heptanu ($\text{LO} = 0$)**; podnosi się ją przez reforming, kraking katalityczny oraz dodatki tlenowe (MTBE, ETBE, etanol).
  - **Wysokotemperaturowa piroliza (koksowanie) węgla kamiennego** ($900\text{–}1100\ ^\circ\text{C}$, bez powietrza) dostarcza czterech produktów: **koksu**, **gazu koksowniczego**, **wody pogazowej** i bogatej w areny oraz fenole **smoły węglowej**.
```
