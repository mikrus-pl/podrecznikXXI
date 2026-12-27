---
title: "Alkeny: reakcje addycji, reguła Markownikowa i polimeryzacja"
requirements: ["XII.5", "XIII.2"]
minutes: 45
status: recenzja
goals:
  - 'wyjaśnisz na podstawie budowy wiązania podwójnego, dlaczego alkeny ulegają reakcjom addycji znacznie łatwiej niż alkany substytucji,'
  - 'zapiszesz równania spalania oraz reakcji addycji wodoru, bromu, chloru, chlorowodoru i wody do wybranych alkenów,'
  - 'przewidzisz możliwość powstania dwóch izomerycznych produktów addycji do niesymetrycznego alkenu i wskażesz produkt główny zgodnie z regułą Markownikowa,'
  - 'zapiszesz równanie polimeryzacji etenu i propenu oraz wyjaśnisz związek między monomerem, merem a polimerem.'
keywords: [alkeny, addycja, wiązanie podwójne, woda bromowa, reguła Markownikowa, karbokation, polimeryzacja, polietylen, monomer]
---

## Dlaczego z prostego gazu powstaje folia i szybki test w probówce?

Foliowe opakowania, zakrętki butelek, rury wodociągowe oraz naturalny gaz przyspieszający dojrzewanie bananów i pomidorów mają wspólnego bohatera – **alkeny**. Te związki stanowią jeden z najważniejszych surowców nowoczesnego przemysłu, ponieważ w przeciwieństwie do biernych alkanów błyskawicznie wchodzą w reakcje z innymi substancjami i łączą się w długie łańcuchy tworzyw sztucznych.

Poznanie zachowania alkenów wyjaśni Ci, jak z lekkiego gazu powstaje wytrzymały plastik oraz jak w pracowni w kilka sekund odróżnić różne grupy węglowodorów. Wiedza z tej lekcji będzie także bezpośrednim fundamentem kolejnych tematów: reakcji alkinów, przemysłowego otrzymywania alkoholi oraz przewidywania produktów reakcji organicznych.

```recap
title: Zanim zaczniesz – odśwież wiązania wielokrotne i izomerię
prompt: Jeśli potrzebujesz szybkiego przypomnienia budowy alkenów, izomerii położenia lub polaryzacji wiązań, otwórz wybraną kartę.
tabs:
  - label: Klasy węglowodorów
    text: 'Alkeny to węglowodory nienasycone o wzorze ogólnym $\text{C}_n\text{H}_{2n}$ z jednym wiązaniem podwójnym $\text{C}=\text{C}$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: Wróć do klas związków organicznych
  - label: Izomeria konstytucyjna
    text: 'Izomery położenia mają identyczny wzór sumaryczny i szkielet węglowy, ale różnią się miejscem przyłączenia podstawnika lub wiązania wielokrotnego.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: Przypomnij sobie izomerię konstytucyjną
  - label: Polaryzacja wiązań
    text: 'W cząsteczce $\text{HCl}$ chlor przyciąga elektrony silniej niż wodór, więc atom wodoru ma ładunek cząstkowy $\delta^+$, a chlor $\delta^-$.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: Przypomnij sobie polaryzację wiązań
```

## Sekret wiązania podwójnego: mocny rdzeń i podatna osłona

Zacznijmy od prostej obserwacji w pracowni. Postaw obok siebie dwie probówki z **wodą bromową** – rozcieńczonym, pomarańczowobrunatnym roztworem bromu w wodzie (nie jest to czysty, ciemnobrunatny i silnie toksyczny ciekły brom $\text{Br}_2$). Gdy do pierwszej probówki wprowadzisz gazowy etan ($\text{C}_2\text{H}_6$), barwa cieczy nie ulegnie zmianie, natomiast gazowy eten ($\text{C}_2\text{H}_4$) w drugiej probówce odbarwi ją w ułamku sekundy.

Takie szybkie odbarwienie to **reakcja charakterystyczna** – prosty test doświadczalny dający jednoznaczną, widoczną zmianę, który pozwala wykryć konkretną cechę cząsteczki w probówce. Skąd bierze się tak ogromna różnica w reaktywności dwóch gazów o tej samej liczbie atomów węgla?

W etanie dwa atomy węgla łączy pojedyncze **wiązanie $\sigma$** (sigma). Wiązanie $\sigma$ to mocne połączenie, którego chmura elektronowa leży dokładnie na osi między jądrami węgla i utrzymuje cały szkielet cząsteczki.

W etenie między atomami węgla istnieje **wiązanie podwójne** ($\text{C}=\text{C}$), które pełni tu rolę aktywnego miejsca cząsteczki (podobnie jak **grupa funkcyjna** – mały fragment atomów doczepiony do szkieletu węglowego, a nie osobna cząsteczka). Wiązanie podwójne nie składa się z dwóch identycznych kresek, lecz z jednego mocnego wiązania $\sigma$ oraz jednego słabszego **wiązania $\pi$** (pi). Chmura elektronowa wiązania $\pi$ wystaje nad i pod płaszczyzną cząsteczki, więc jest słabiej chroniona i łatwa do rozerwania.

Ta odsłonięta chmura elektronowa zachowuje się jak otwarte miejsce dla innych reagentów. Gdy w pobliżu znajdzie się cząsteczka bromu, chlorowodoru czy wodoru na katalizatorze, wiązanie $\pi$ pęka bez naruszania głównego szkieletu $\sigma$. W miejsce jednej zerwanej kreski przy każdym z dwóch atomów węgla powstaje nowe wiązanie pojedyncze – zachodzi **addycja**, czyli przyłączenie całej cząsteczki reagenta bez powstawania produktu ubocznego (i bez wyrzucania atomów ze szkieletu).

```scene
model: chemia/alkeny-i-alkiny
title: 'Alkan a alken: skąd biorą się wolne miejsca na nowe atomy?'
caption: 'Przełącz rodzinę z alkanu na alken i włącz porównanie z alkanem. Przerywane kółka pokazują dokładnie te dwa miejsca, które czekają na przyłączenie nowych atomów.'
height: 460
params: { rodzina: alken, n: 2, zapis: strukturalny, porownaj: true }
controls:
  - id: rodzina
    label: Rodzina węglowodorów
    type: choice
    value: alken
    options:
      - { value: alkan, label: alkan (C–C) }
      - { value: alken, label: alken (C=C) }
  - { id: n, label: 'Liczba atomów węgla (n)', type: slider, min: 2, max: 4, step: 1, value: 2 }
  - { id: porownaj, label: 'Pokaż brakujące H względem alkanu', type: toggle, value: true }
steps:
  - title: Nasycony etan
    text: 'W etanie ($\text{C}_2\text{H}_6$) wszystkie cztery wiązania każdego węgla są zajęte przez pojedyncze połączenia. Nie ma wolnego miejsca na addycję.'
    state: { rodzina: alkan, n: 2, zapis: strukturalny, porownaj: false }
    focus: atom-h
  - title: Podwójne wiązanie w etenie
    text: 'Zamiana wiązania pojedynczego na podwójne ($\text{C}=\text{C}$) zabiera po jednym atomie wodoru z każdego z dwóch sąsiednich atomów węgla.'
    state: { rodzina: alken, n: 2, zapis: strukturalny, porownaj: true }
    focus: wiazanie-wielokrotne
  - title: Dwa gotowe miejsca
    text: 'Przerywane kółka wskazują dwa miejsca, w które podczas addycji mogą wejść nowe atomy – na przykład dwa atomy bromu lub atomy $\text{H}$ i $\text{Cl}$.'
    state: { rodzina: alken, n: 2, zapis: strukturalny, porownaj: true }
    focus: puste-miejsca
  - title: Niesymetryczny propen
    text: 'Zwiększ liczbę atomów węgla do $n = 3$. Zauważ, że przy pierwszym węglu wiązania podwójnego są dwa atomy wodoru ($\text{CH}_2$), a przy drugim tylko jeden ($\text{CH}$).'
    state: { rodzina: alken, n: 3, zapis: strukturalny, porownaj: true }
    focus: wzor-ogolny
parts:
  - id: atom-c
    name: Atomy węgla
    text: 'Każdy atom węgla tworzy łącznie cztery wiązania kowalencyjne.'
  - id: atom-h
    name: Atomy wodoru
    text: 'W alkenie o jednym wiązaniu podwójnym liczba atomów wodoru wynosi dokładnie $2n$.'
  - id: wiazanie-wielokrotne
    name: Wiązanie podwójne C=C
    text: 'Jedno mocne wiązanie $\sigma$ i jedno słabsze wiązanie $\pi$, które otwiera się w reakcjach addycji.'
  - id: puste-miejsca
    name: Dwa miejsca dla addycji
    text: 'Alken ma o $2$ atomy wodoru mniej niż alkan o tej samej liczbie atomów węgla. Po rozerwaniu wiązania $\pi$ oba węgle zyskują po jednym nowym wiązaniu.'
  - id: wzor-ogolny
    name: Wzór ogólny i szereg
    text: 'Wzór ogólny alkenów z jednym wiązaniem podwójnym to $\text{C}_n\text{H}_{2n}$.'
```

## Spalanie alkenów

Podobnie jak alkany, alkeny są substancjami palnymi. Ponieważ w alkenach udział masowy węgla jest większy niż w alkanach (w etenie węgiel stanowi ponad $85\%$ masy, a w etanie około $80\%$), alkeny palą się jaśniejszym i łatwiej kopcącym płomieniem.

W zależności od dopływu tlenu dla etenu ($\text{C}_2\text{H}_4$) zapisujemy trzy równania spalania:

- spalanie całkowite:

$$
\text{C}_2\text{H}_4 + 3\,\text{O}_2 \rightarrow 2\,\text{CO}_2 + 2\,\text{H}_2\text{O}
$$

- półspalanie:

$$
\text{C}_2\text{H}_4 + 2\,\text{O}_2 \rightarrow 2\,\text{CO} + 2\,\text{H}_2\text{O}
$$

- spalanie niecałkowite:

$$
\text{C}_2\text{H}_4 + \text{O}_2 \rightarrow 2\,\text{C} + 2\,\text{H}_2\text{O}
$$

## Cztery kluczowe reakcje addycji do etenu

W etenie ($\text{CH}_2=\text{CH}_2$) oba atomy węgla wiązania podwójnego są identyczne. Każda reakcja addycji przebiega tu jednoznacznie i prowadzi do jednego produktu. Warto przy tym pamiętać o precyzyjnej obserwacji laboratoryjnej: czysty brom ($\text{Br}_2$) w temperaturze pokojowej jest **ciemnobrunatną, dymiącą cieczą**, a w szkolnych doświadczeniach używa się jego bezpieczniejszego, rozcieńczonego roztworu wodnego – pomarańczowobrunatnej **wody bromowej**.

```derivation
title: 'Cztery reakcje addycji do etenu (CH₂=CH₂)'
intro: 'W każdej reakcji pęka wiązanie $\pi$ między atomami węgla, a fragmenty drugiego substratu dołączają się do sąsiednich atomów węgla.'
idea: 'Rozdzielamy przyłączaną cząsteczkę na dwie części ($\text{H}-\text{H}$, $\text{Br}-\text{Br}$, $\text{H}-\text{Cl}$, $\text{H}-\text{OH}$) i dopisujemy po jednej części do każdego z dwóch atomów węgla dawnego wiązania podwójnego.'
parts:
  - label: '1. Addycja wodoru (uwodornienie) wobec Ni lub Pt'
    steps:
      - eq: '\text{CH}_2=\text{CH}_2 + \text{H}_2 \xrightarrow{\text{Ni}} \text{CH}_3-\text{CH}_3'
        op: 'Zamieniamy alken w alkan (etan)'
        why: 'Wodór wymaga katalizatora metalicznego, aby rozerwać mocne wiązanie $\text{H}-\text{H}$. Każdy atom węgla przyłącza jeden atom $\text{H}$.'
    final: '\text{produkt: etan } (\text{CH}_3-\text{CH}_3)'
  - label: '2. Addycja bromu lub chloru (próba z wodą bromową)'
    steps:
      - eq: '\text{CH}_2=\text{CH}_2 + \text{Br}_2 \rightarrow \text{CH}_2\text{Br}-\text{CH}_2\text{Br}'
        op: 'Odbarwiamy wodę bromową w temperaturze pokojowej'
        why: 'Powstała pochodna bromowa jest bezbarwna, więc zużywanie rozpuszczonego $\text{Br}_2$ natychmiast odbarwia roztwór. Analogicznie z $\text{Cl}_2$ powstaje 1,2-dichloroetan ($\text{CH}_2\text{Cl}-\text{CH}_2\text{Cl}$).'
    final: '\text{produkt: 1,2-dibromoetan } (\text{CH}_2\text{Br}-\text{CH}_2\text{Br})'
  - label: '3. Addycja chlorowodoru (HCl)'
    steps:
      - eq: '\text{CH}_2=\text{CH}_2 + \text{HCl} \rightarrow \text{CH}_3-\text{CH}_2\text{Cl}'
        op: 'Przyłączamy H do jednego, a Cl do drugiego węgla'
        why: 'Ponieważ eten jest symetryczny, wybór atomu węgla dla $\text{H}$ i dla $\text{Cl}$ daje zawsze tę samą cząsteczkę chloroetanu.'
    final: '\text{produkt: chloroetan } (\text{CH}_3-\text{CH}_2\text{Cl})'
  - label: '4. Addycja wody (uwodnienie) wobec katalizatora H⁺'
    steps:
      - eq: '\text{CH}_2=\text{CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3-\text{CH}_2-\text{OH}'
        op: 'Przemysłowo otrzymujemy etanol z etenu'
        why: 'Cząsteczkę wody rozpisujemy jako $\text{H}-\text{OH}$. Jeden atom węgla przyłącza atom wodoru, a drugi grupę hydroksylową $-\text{OH}$.'
    final: '\text{produkt: etanol } (\text{CH}_3-\text{CH}_2-\text{OH})'
result: 'Każda reakcja addycji do etenu otwiera wiązanie $\pi$ według wspólnego schematu $\text{CH}_2=\text{CH}_2 + \text{X}-\text{Y} \rightarrow \text{CH}_2\text{X}-\text{CH}_2\text{Y}$.'
```

## Niesymetryczny alken i niesymetryczny reagent: dwa możliwe produkty

Wszystko staje się ciekawsze, gdy zamiast symetrycznego etenu weźmiemy **propen** ($\text{CH}_2=\text{CH}-\text{CH}_3$) i dodamy niesymetryczną cząsteczkę, na przykład $\text{HCl}$ lub $\text{H}_2\text{O}$. W propenie atomy węgla przy wiązaniu podwójnym nie są jednakowe:

- skrajny węgiel $\text{C}1$ ma **dwa** atomy wodoru ($\text{CH}_2=$),
- środkowy węgiel $\text{C}2$ ma tylko **jeden** atom wodoru ($=\text{CH}-$).

Teoretycznie przyłączenie $\text{HCl}$ do propenu może przebiec na dwa sposoby i dać dwa różne izomery:

- gdy $\text{H}$ trafi do $\text{C}1$, a $\text{Cl}$ do $\text{C}2$, powstaje **2-chloropropan** ($\text{CH}_3-\text{CHCl}-\text{CH}_3$),
- gdy $\text{H}$ trafi do $\text{C}2$, a $\text{Cl}$ do $\text{C}1$, powstaje **1-chloropropan** ($\text{CH}_2\text{Cl}-\text{CH}_2-\text{CH}_3$).

Doświadczenie pokazuje, że oba izomery mogą powstać, ale **2-chloropropan stanowi zdecydowaną większość produktu** (jest produktem głównym). Dlaczego natura wybiera właśnie tę drogę?

Reakcja zachodzi w dwóch etapach. Najpierw dodatnio naładowany jon $\text{H}^+$ przyłącza się do jednego z węgli wiązania podwójnego, zabierając parę elektronową wiązania $\pi$. Na sąsiednim atomie węgla pojawia się wtedy niedobór elektronów i ładunek dodatni – tworzy się przejściowy **karbokation**. Karbokation to nietrwały jon z ładunkiem dodatnim na atomie węgla; nie jest to trwały związek, który można zamknąć w butelce, ani elektrycznie obojętny rodnik.

- Jeśli $\text{H}^+$ przyłączy się do węgla $\text{C}1$, ładunek dodatni powstaje na środkowym węglu $\text{C}2$ ($\text{CH}_3-\text{C}^+\text{H}-\text{CH}_3$). Ten węgiel jest otoczony przez **dwie** grupy $-\text{CH}_3$, które lekko podsuwają ku niemu gęstość elektronową i stabilizują ładunek dodatni. To **karbokation II-rzędowy**.
- Jeśli $\text{H}^+$ przyłączy się do węgla $\text{C}2$, ładunek dodatni ląduje na skrajnym węglu $\text{C}1$ ($^+\text{CH}_2-\text{CH}_2-\text{CH}_3$). Pomaga mu tylko **jedna** grupa węglowodorowa. Taki **karbokation I-rzędowy** ma wyższą energię i tworzy się znacznie trudniej.

Ponieważ droga przez trwalszy karbokation II-rzędowy ma niższą barierę energetyczną, zachodzi znacznie szybciej. W drugim etapie anion $\text{Cl}^-$ po prostu dołącza do dodatniego węgla $\text{C}2$, dając 2-chloropropan. Tę prawidłowość nazywamy **regułą Markownikowa**.

```callout
kind: definicja
title: Reguła Markownikowa w praktyce
text: 'Podczas addycji cząsteczek niesymetrycznych (takich jak $\text{HCl}$, $\text{HBr}$ czy $\text{H}_2\text{O}$) do niesymetrycznych alkenów atom wodoru przyłącza się głównie do tego atomu węgla wiązania podwójnego, który jest już związany z **większą liczbą atomów wodoru**. Dzięki temu reakcja biegnie przez trwalszy karbokation, a podstawnik ($-\text{Cl}$, $-\text{Br}$, $-\text{OH}$) trafia głównie do atomu węgla z mniejszą liczbą atomów wodoru.'
```

```scene
model: chemia/markownikow-karbokationy
title: 'Dwie drogi addycji do propenu – dlaczego wygrywa jedna?'
caption: 'Przesuwaj suwak postępu reakcji i porównuj wysokość bariery energetycznej (Eₐ) dla obu dróg. Zmień odczynnik na HCl lub H₂O, aby zobaczyć produkty.'
height: 500
params: { droga: c1, postep: 0, odczynnik: HCl }
controls:
  - id: odczynnik
    label: Odczynnik
    type: choice
    value: HCl
    options:
      - { value: HCl, label: 'HCl' }
      - { value: HBr, label: 'HBr' }
      - { value: H2O, label: 'H₂O (H⁺)' }
  - id: droga
    label: Dokąd trafia atom H?
    type: choice
    value: c1
    options:
      - { value: c1, label: 'do C1 (główna)' }
      - { value: c2, label: 'do C2 (uboczna)' }
  - { id: postep, label: Postęp reakcji, type: slider, min: 0, max: 1, step: 0.05, value: 0 }
steps:
  - title: Substraty przed zderzeniem
    text: 'Propen jest niesymetryczny: węgiel $\text{C}1$ ma $2$ atomy $\text{H}$, a węgiel $\text{C}2$ tylko $1$ atom $\text{H}$. W $\text{H}-\text{Cl}$ biegun $\delta^+$ leży na wodorze.'
    state: { droga: c1, postep: 0, odczynnik: HCl }
    focus: alken
  - title: Trwalszy karbokation II-rzędowy
    text: 'Gdy $\text{H}^+$ trafia do $\text{C}1$, ładunek dodatni pojawia się na środkowym węglu $\text{C}2$. Dwie sąsiednie grupy $-\text{CH}_3$ pomagają rozproszyć ten ładunek, więc bariera $E_a$ jest niższa.'
    state: { droga: c1, postep: 0.5, odczynnik: HCl }
    focus: karbokation
  - title: Produkt główny – 2-chloropropan
    text: 'Anion $\text{Cl}^-$ dołącza do dodatniego węgla $\text{C}2$. Głównym produktem reakcji jest 2-chloropropan.'
    state: { droga: c1, postep: 1, odczynnik: HCl }
    focus: produkt
  - title: Droga uboczna – wyższa bariera
    text: 'Przełącz na drogę do $\text{C}2$. Karbokation I-rzędowy leży znacznie wyżej na wykresie energii, dlatego 1-chloropropan powstaje tylko w śladowych ilościach.'
    state: { droga: c2, postep: 0.5, odczynnik: HCl }
    focus: wykres-energii
  - title: Sprawdź uwodnienie propenu
    text: 'Zmień odczynnik na $\text{H}_2\text{O}$ i przesuń postęp do końca. Zobaczysz, że głównym produktem jest propan-2-ol, a nie propan-1-ol.'
    state: { droga: c1, postep: 1, odczynnik: H2O }
    focus: produkt
parts:
  - id: alken
    name: Cząsteczka propenu
    text: 'Niesymetryczny alken o trzech atomach węgla. Węgiel $\text{C}1$ ma więcej atomów wodoru niż $\text{C}2$.'
  - id: elektrofil
    name: Odczynnik przyłączany
    text: 'Cząsteczka $\text{HCl}$, $\text{HBr}$ lub $\text{H}_2\text{O}$ w środowisku kwasowym dostarcza jonu $\text{H}^+$ w pierwszym etapie reakcji.'
  - id: karbokation
    name: Karbokation przejściowy
    text: 'Jon z dodatnio naładowanym atomem węgla. Dwie grupy alkilowe stabilizują ładunek znacznie lepiej niż jedna.'
  - id: wykres-energii
    name: Profil energetyczny obu dróg
    text: 'Niższy szczyt energii aktywacji $E_a$ oznacza szybszą reakcję i zdecydowaną przewagę danego produktu.'
  - id: produkt
    name: Produkt reakcji
    text: 'Produkt główny powstaje przez karbokation II-rzędowy, a produkt uboczny przez mniej trwały karbokation I-rzędowy.'
```

## Polimeryzacja alkenów: od gazu do tworzywa sztucznego

Co się stanie, gdy w reaktorze pod wysokim ciśnieniem i w obecności katalizatora umieścimy czysty eten bez żadnego dodatkowego reagenta? Cząsteczki etenu zaczną przyłączać się bezpośrednio jedna do drugiej!

```scene
model: chemia/wegiel-w-polimerze
title: 'Które atomy węgla tworzą szkielet polimeru?'
caption: 'Zielona ramka śledzi jedną cząsteczkę i pochodzący z niej fragment łańcucha. Zmieniaj widok po kolei. Kreski przerywane na końcach oznaczają dalszy ciąg polimeru.'
experiment: 'Porównaj eten i propen w widoku łańcucha. Policz węgle w głównym rzędzie, a następnie wszystkie widoczne atomy węgla.'
height: 432
start: steps
controls:
  - id: monomer
    type: choice
    label: Monomer
    value: eten
    options: [{ value: eten, label: eten }, { value: propen, label: propen }]
  - id: etap
    type: choice
    label: Widok
    value: 1
    options: [{ value: 1, label: jedna }, { value: 2, label: trzy }, { value: 3, label: łańcuch }]
steps:
  - title: 'Zacznij od pary'
    text: 'W pojedynczej cząsteczce etenu dwie kreski między grupami CH₂ oznaczają wiązanie podwójne. Każda grupa zawiera jeden atom węgla i dwa atomy wodoru.'
    state: { monomer: eten, etap: 1 }
  - title: 'Dołóż sąsiadów'
    text: 'Przed reakcją mamy trzy osobne cząsteczki. Gdzie mogłyby powstać nowe wiązania, gdyby w każdej parze została tylko jedna kreska?'
    state: { monomer: eten, etap: 2 }
  - title: 'Odszukaj nowe wiązania'
    text: 'W łańcuchu niebieskie kreski łączą sąsiednie pary. Zaznaczony fragment łańcucha to jeden mer. Żaden atom wodoru ani węgla nie odszedł. Porównujemy stan przed reakcją i po niej.'
    state: { monomer: eten, etap: 3 }
  - title: 'A gdy węgle są trzy?'
    text: 'W propenie tylko dwa atomy węgla łączy wiązanie podwójne. Trzeci należy do żółtej grupy CH₃. Czy po połączeniu trzech cząsteczek szkielet będzie miał sześć czy dziewięć atomów węgla?'
    state: { monomer: propen, etap: 2 }
  - title: 'Sześć w rzędzie, trzy z boku'
    text: 'W polipropylenie żółte grupy CH₃ nadal są przy tych samych atomach. Każdy monomer propenowy wnosi dwa atomy węgla do głównego łańcucha, a jeden do bocznej grupy metylowej.'
    state: { monomer: propen, etap: 3 }
```

Wiązanie $\pi$ w każdej cząsteczce etenu pęka, a sąsiednie fragmenty $-\text{CH}_2-\text{CH}_2-$ spinają się wiązaniami kowalencyjnymi w gigantyczny łańcuch złożony z tysięcy ogniw. Tę reakcję nazywamy **polimeryzacją addycyjną** – w przeciwieństwie do kondensacji nie wydziela się tu żaden produkt uboczny, a w przeciwieństwie do zwykłego zmieszania powstają trwałe wiązania chemiczne.

$$
n\,\text{CH}_2=\text{CH}_2 \xrightarrow{T,\,p,\,\text{kat.}} (-\text{CH}_2-\text{CH}_2-)_n
$$

Warto zapamiętać trzy podstawowe pojęcia:

- **monomer** – mała cząsteczka wyjściowa z wiązaniem podwójnym (tutaj eten, $\text{CH}_2=\text{CH}_2$),
- **mer** – powtarzający się fragment w łańcuchu (tutaj $-\text{CH}_2-\text{CH}_2-$),
- **polimer** – wielkocząsteczkowy produkt reakcji (tutaj **polietylen**, oznaczany symbolem PE, z którego wytwarza się folie, butelki i rury).

Analogicznie przebiega polimeryzacja **propenu** ($\text{CH}_2=\text{CH}-\text{CH}_3$). Bardzo ważny szczegół: w łańcuchu głównym łączą się wyłącznie dwa atomy węgla z dawnego wiązania podwójnego! Grupa metylowa ($-\text{CH}_3$) nie wchodzi w skład kręgosłupa łańcucha, lecz odstaje na bok jako rozgałęzienie. Powstaje w ten sposób **polipropylen** (PP), z którego robi się m.in. nakrętki do butelek, strzykawki i zderzaki samochodowe.

$$
n\,\text{CH}_2=\text{CH}(\text{CH}_3) \xrightarrow{T,\,p,\,\text{kat.}} (-\text{CH}_2-\text{CH}(\text{CH}_3)-)_n
$$

```steps
title: Algorytm przewidywania produktu addycji do alkenu
steps:
  - icon: 1️⃣
    title: Znajdź wiązanie podwójne C=C
    text: 'Zaznacz dwa atomy węgla połączone wiązaniem podwójnym. Reszta łańcucha węglowego nie bierze udziału w reakcji i przepisujesz ją bez zmian.'
  - icon: 2️⃣
    title: Otwórz jedną kreskę wiązania podwójnego
    text: 'Zamień $\text{C}=\text{C}$ na $\text{C}-\text{C}$. Każdy z tych dwóch atomów węgla ma teraz jedno wolne miejsce na nowy podstawnik.'
  - icon: 3️⃣
    title: Sprawdź symetrię alkenu i odczynnika
    text: 'Jeśli odczynnik jest symetryczny ($\text{H}_2$, $\text{Br}_2$, $\text{Cl}_2$) albo alken jest symetryczny (np. eten, but-2-en), powstaje tylko jeden produkt.'
  - icon: 4️⃣
    title: Zastosuj regułę Markownikowa dla układu niesymetrycznego
    text: 'Gdy zarówno alken, jak i odczynnik ($\text{HCl}$, $\text{H}_2\text{O}$) są niesymetryczne, wskaż dwa możliwe izomery i wyróżnij produkt główny: $\text{H}$ idzie do węgla z większą liczbą atomów $\text{H}$.'
done: Bezbłędnie zapisujesz równania addycji dla dowolnego prostego alkenu!
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Addycja HCl i H₂O do propenu'
prompt: |
  Zapisz za pomocą wzorów półstrukturalnych równania reakcji propenu ($\text{CH}_2=\text{CH}-\text{CH}_3$) prowadzące do **produktów głównych** z następującymi reagentami:
  1. chlorowodorem ($\text{HCl}$),
  2. wodą ($\text{H}_2\text{O}$) w obecności katalizatora kwasowego ($\text{H}^+$).
  Podaj także nazwę produktu ubocznego w obu reakcjach.
hint: 'Policz atomy wodoru przy węglu C1 oraz przy węglu C2 wiązania podwójnego w propenie, a następnie zastosuj regułę Markownikowa.'
idea: 'W propenie węgiel $\text{C}1$ ma $2$ atomy $\text{H}$, a węgiel $\text{C}2$ ma $1$ atom $\text{H}$. W produkcie głównym atom wodoru z odczynnika dołącza do $\text{C}1$, a grupa $-\text{Cl}$ lub $-\text{OH}$ do $\text{C}2$.'
parts:
  - label: '1. propen + HCl'
    steps:
      - eq: '\text{CH}_2=\text{CH}-\text{CH}_3 + \text{HCl} \rightarrow \text{CH}_3-\text{CHCl}-\text{CH}_3'
        op: 'Wskazujemy produkt główny i uboczny'
        why: 'Atom $\text{H}$ przyłącza się do grupy $\text{CH}_2=$ (tworząc $\text{CH}_3-$), a atom $\text{Cl}$ do środkowego węgla. Produktem głównym jest 2-chloropropan, a ubocznym 1-chloropropan.'
    final: '\text{produkt główny: 2-chloropropan; produkt uboczny: 1-chloropropan}'
  - label: '2. propen + H₂O'
    steps:
      - eq: '\text{CH}_2=\text{CH}-\text{CH}_3 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3-\text{CH(OH)}-\text{CH}_3'
        op: 'Rozdzielamy wodę na H i –OH'
        why: 'Atom $\text{H}$ trafia do skrajnego węgla $\text{C}1$, a grupa $-\text{OH}$ do środkowego węgla $\text{C}2$. Produktem głównym jest propan-2-ol, a ubocznym propan-1-ol.'
    final: '\text{produkt główny: propan-2-ol; produkt uboczny: propan-1-ol}'
```

```reveal
title: 'Zadanie 2: Porównanie addycji do but-1-enu i but-2-enu'
prompt: |
  Przeanalizuj reakcję dwóch izomerów z chlorowodorem ($\text{HCl}$):
  - **but-1-enu** ($\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$),
  - **but-2-enu** ($\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$).
  W którym przypadku powstają dwa różne izomeryczne produkty, a w którym tylko jeden produkt? Zapisz oba równania.
hint: 'Sprawdź, czy oba atomy węgla przy wiązaniu podwójnym mają taką samą liczbę atomów wodoru i jednakowe otoczenie.'
idea: 'Tylko niesymetryczny alken może utworzyć dwa różne izomery z niesymetrycznym odczynnikiem $\text{HCl}$. W symetrycznym alkenie oba kierunki przyłączenia prowadzą do tej samej cząsteczki.'
parts:
  - label: '1. but-1-en (niesymetryczny)'
    steps:
      - eq: '\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3 + \text{HCl} \rightarrow \text{CH}_3-\text{CHCl}-\text{CH}_2-\text{CH}_3 \;\text{(główny)}'
        op: 'Porównujemy oba kierunki addycji'
        why: 'Węgiel $\text{C}1$ ma $2$ atomy $\text{H}$, a węgiel $\text{C}2$ ma $1$ atom $\text{H}$. Głównym produktem jest 2-chlorobutan, a ubocznym 1-chlorobutan.'
    final: '\text{dwa izomery: 2-chlorobutan (główny) i 1-chlorobutan (uboczny)}'
  - label: '2. but-2-en (symetryczny)'
    steps:
      - eq: '\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3 + \text{HCl} \rightarrow \text{CH}_3-\text{CH}_2-\text{CHCl}-\text{CH}_3'
        op: 'Sprawdzamy symetrię wiązania C=C'
        why: 'Oba atomy węgla przy wiązaniu podwójnym są identyczne (po jednym $\text{H}$ i po jednej grupie $-\text{CH}_3$). Niezależnie od strony przyłączenia powstaje wyłącznie 2-chlorobutan.'
    final: '\text{jeden produkt: 2-chlorobutan}'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co obserwujemy po wprowadzeniu gazowego etenu do pomarańczowobrunatnej wody bromowej w temperaturze pokojowej?'
    options:
      - text: 'Woda bromowa szybko się odbarwia, ponieważ brom przyłącza się do wiązania podwójnego etenu i powstaje bezbarwny 1,2-dibromoetan.'
        correct: true
      - text: 'Nic się nie zmienia, ponieważ alkeny reagują z bromem dopiero po wystawieniu na światło UV.'
        feedback: 'Światła wymagają nasycone alkany w reakcji substytucji. Alkeny odbarwiają wodę bromową natychmiast, nawet w ciemności.'
      - text: 'Roztwór zmienia barwę na fioletową i wydziela się gazowy wodór.'
        feedback: 'W addycji bromu nie wydziela się żaden gaz – atomy bromu dołączają się bezpośrednio do cząsteczki alkenu.'
    explanation: 'Odbarwienie wody bromowej jest klasyczną próbą wykrywającą wiązanie wielokrotne w węglowodorach nienasyconych.'
  - question: 'Dlaczego w reakcji propenu z HCl produktem głównym jest 2-chloropropan, a nie 1-chloropropan?'
    options:
      - text: 'Przyłączenie jonu $\text{H}^+$ do skrajnego węgla $\text{C}1$ prowadzi do trwalszego karbokationu II-rzędowego z niższą barierą energetyczną.'
        correct: true
      - text: 'Atom chloru jest zbyt duży, aby zmieścić się przy skrajnym atomie węgla $\text{C}1$.'
        feedback: 'Przy skrajnym węglu jest wręcz więcej miejsca przestrzennego. O wyniku decyduje trwałość karbokationu przejściowego, a nie rozmiar atomu chloru.'
      - text: 'W propenie wiązanie podwójne leży między węglem $\text{C}2$ a $\text{C}3$, więc chlor nie ma dostępu do $\text{C}1$.'
        feedback: 'W propenie wiązanie podwójne zawsze łączy węgiel $\text{C}1$ z węglem $\text{C}2$.'
    explanation: 'Dwie grupy metylowe przy środkowym atomie węgla stabilizują ładunek dodatni karbokationu II-rzędowego znacznie skuteczniej niż jedna grupa alkilowa w karbokationie I-rzędowym.'
  - question: 'Który produkt główny powstanie podczas uwodnienia propenu ($\text{CH}_2=\text{CH}-\text{CH}_3 + \text{H}_2\text{O}$) wobec katalizatora $\text{H}^+$?'
    options:
      - text: 'propan-2-ol ($\text{CH}_3-\text{CH(OH)}-\text{CH}_3$).'
        correct: true
      - text: 'propan-1-ol ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$).'
        feedback: 'Propan-1-ol powstaje jedynie jako produkt uboczny – zgodnie z regułą Markownikowa grupa $-\text{OH}$ trafia głównie do węgla o mniejszej liczbie atomów wodoru.'
      - text: 'propan ($\text{CH}_3-\text{CH}_2-\text{CH}_3$).'
        feedback: 'Propan powstaje w reakcji uwodornienia ($+\text{H}_2$), a nie uwodnienia ($+\text{H}_2\text{O}$).'
    explanation: 'W uwodnieniu niesymetrycznego propenu atom $\text{H}$ dołącza głównie do $\text{C}1$, a grupa $-\text{OH}$ do $\text{C}2$, dając propan-2-ol.'
  - question: 'Który zapis poprawnie przedstawia mer polipropylenu otrzymanego w polimeryzacji propenu ($\text{CH}_2=\text{CH}-\text{CH}_3$)?'
    options:
      - text: '$-\text{CH}_2-\text{CH}(\text{CH}_3)-$'
        correct: true
      - text: '$-\text{CH}_2-\text{CH}_2-\text{CH}_2-$'
        feedback: 'W polimeryzacji łączą się wyłącznie atomy węgla z dawnego wiązania podwójnego! Grupa $-\text{CH}_3$ musi pozostać bocznym podstawnikiem.'
      - text: '$-\text{CH}=\text{CH}-\text{CH}_3-$'
        feedback: 'Podczas polimeryzacji wiązanie podwójne otwiera się i w merze polipropylenu zostają wyłącznie wiązania pojedyncze.'
    explanation: 'W łańcuchu głównym polimeru występują dwa atomy węgla z wiązania podwójnego monomeru, a grupa $-\text{CH}_3$ stanowi podstawnik boczny.'
```

## Podsumowanie

- Wysoka reaktywność alkenów wynika z obecności słabszego **wiązania $\pi$** w wiązaniu podwójnym $\text{C}=\text{C}$, które łatwo pęka podczas reakcji **addycji**.
- Alkeny ulegają **spalaniu** (całkowitemu, półspalaniu i niecałkowitemu) oraz **addycji** wodoru ($\text{H}_2$), bromu i chloru ($\text{Br}_2$, $\text{Cl}_2$), chlorowodoru ($\text{HCl}$) i wody ($\text{H}_2\text{O}$). Odbarwienie wody bromowej odróżnia alkeny od alkanów.
- Przyłączenie niesymetrycznego reagenta ($\text{HCl}$, $\text{H}_2\text{O}$) do niesymetrycznego alkenu może dać dwa izomery, przy czym zgodnie z **regułą Markownikowa** przeważa produkt powstający przez trwalszy karbokation.
- W reakcji **polimeryzacji** wiele cząsteczek monomeru (np. etenu lub propenu) łączy się przez rozerwanie wiązań podwójnych w długie łańcuchy polimerów (np. polietylenu lub polipropylenu) bez produktu ubocznego.
