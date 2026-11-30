---
title: "Sole: kation metalu spotyka anion reszty kwasowej"
requirements: ["7.7"]
minutes: 45
status: szkic
goals:
  - 'opiszesz sole jako związki o budowie jonowej złożone z kationów metali oraz anionów reszt kwasowych,'
  - 'ułożysz poprawny wzór sumaryczny soli na podstawie jej nazwy (z użyciem nawiasów i skracaniem indeksów, także dla octanów),'
  - 'podasz poprawną nazwę soli na podstawie wzoru sumarycznego, uwzględniając wartościowość metalu i końcówkę reszty kwasowej.'
keywords: [sól, związek jonowy, kation metalu, anion reszty kwasowej, chlorki, azotany(V), siarczany(VI), węglany, fosforany(V), octany]
---

## Sól to nie tylko solniczka!

Gdy przy obiedzie prosisz o sól, dostajesz białe kryształki chlorku sodu ($\text{NaCl}$). Tymczasem dla chemika sól kuchenna jest zaledwie **jednym z tysięcy** związków należących do potężnej rodziny **soli**!

Kreda, którą piszesz po tablicy, i marmur, z którego powstają rzeźby, to sól zwana węglanem wapnia ($\text{CaCO}_3$). Gips unieruchamiający złamaną rękę to siarczan(VI) wapnia ($\text{CaSO}_4$). Nawet twardy minerał budujący Twoje kości i zęby to sól – fosforan(V) wapnia ($\text{Ca}_3(\text{PO}_4)_2$)! Co łączy ze sobą sól kuchenną, kredę, gips i kości?

## Budowa soli – układanka z kationu metalu i anionu reszty kwasowej

Znasz już dwa elementy tej układanki z poprzednich lekcji:
- z wodorotlenków znasz **kationy metali** (np. $\text{Na}^+$, $\text{K}^+$, $\text{Ca}^{2+}$, $\text{Mg}^{2+}$, $\text{Al}^{3+}$, $\text{Fe}^{3+}$, $\text{Cu}^{2+}$),
- z kwasów znasz **aniony reszt kwasowych** (np. $\text{Cl}^-$, $\text{NO}_3^-$, $\text{SO}_4^{2-}$, $\text{CO}_3^{2-}$, $\text{PO}_4^{3-}$, $\text{CH}_3\text{COO}^-$).

```scene
model: chemia/sole-skladanka
title: 'Kation + anion = sól'
caption: 'Jony narysowane osobno – w krysztale soli leżą na przemian i jest ich ogromnie dużo. Wielkości drobin i kolory pierwiastków są umowne; ładunek jonu jest w kółku (plus różowy, minus niebieski).'
height: 480
params: { widok: skladanka, krzyz: false }
controls:
  - id: metal
    label: Kation metalu
    type: choice
    options: [{ value: na, label: 'Na⁺' }, { value: k, label: 'K⁺' }, { value: ca, label: 'Ca²⁺' }, { value: mg, label: 'Mg²⁺' }, { value: al, label: 'Al³⁺' }, { value: fe, label: 'Fe³⁺' }, { value: cu, label: 'Cu²⁺' }]
  - id: reszta
    label: Anion reszty kwasowej
    type: choice
    options: [{ value: cl, label: 'Cl⁻' }, { value: no3, label: 'NO₃⁻' }, { value: so4, label: 'SO₄²⁻' }, { value: co3, label: 'CO₃²⁻' }, { value: po4, label: 'PO₄³⁻' }, { value: ch3coo, label: 'CH₃COO⁻' }]
  - { id: buduj, label: Układam samodzielnie, type: toggle, value: false }
steps:
  - title: Dwa klocki
    text: 'Po lewej **kation sodu** $\text{Na}^+$, po prawej **anion chlorkowy** $\text{Cl}^-$. Jeden ładunek dodatni i jeden ujemny – suma wynosi zero.'
    state: { metal: na, reszta: cl, etap: 1, buduj: false }
  - title: Sól kuchenna
    text: 'Jony w stosunku $1 : 1$ to **chlorek sodu** $\text{NaCl}$. Indeksów równych $1$ we wzorze nie piszemy.'
    state: { metal: na, reszta: cl, etap: 5, buduj: false }
    focus: wzor
  - title: Reszta z kilku atomów
    text: 'Anion azotanowy(V) $\text{NO}_3^-$ to cała grupa: atom azotu i trzy atomy tlenu. Ładunek $1-$ ma **cała grupa** (przerywana obwódka), nie jeden atom. Razem z $\text{K}^+$ daje $\text{KNO}_3$.'
    state: { metal: k, reszta: no3, etap: 5, buduj: false }
    focus: anion
  - title: Ładunki się nie równoważą
    text: 'Kation magnezu ma ładunek $2+$, anion chlorkowy tylko $1-$. Suma: $+2 - 1 = +1$. Taki kryształ nie byłby obojętny.'
    state: { metal: mg, reszta: cl, etap: 1, buduj: false }
    focus: bilans
  - title: Drugi anion
    text: 'Dokładamy drugi anion $\text{Cl}^-$: $1 \cdot (+2) = +2$ i $2 \cdot (-1) = -2$. Suma wynosi zero.'
    state: { metal: mg, reszta: cl, etap: 2, buduj: false }
  - title: Wzór i nazwa
    text: 'Jeden $\text{Mg}^{2+}$ na dwa $\text{Cl}^-$: **chlorek magnezu** $\text{MgCl}_2$. Magnez leży w 2. grupie, ma stałą wartościowość – w nazwie nie ma cyfry rzymskiej.'
    state: { metal: mg, reszta: cl, etap: 5, buduj: false }
  - title: Twoja kolej
    text: 'Włączony tryb „Układam samodzielnie”. Dobierz przyciskami tyle kationów glinu i anionów chlorkowych, żeby suma ładunków wyniosła zero. Potem wybierz inne jony pod sceną.'
    state: { metal: al, reszta: cl, etap: 5, buduj: true }
parts:
  - id: kation
    name: Kation metalu
    text: 'Jon dodatni. Liczba przy plusie to ładunek – taka sama jak wartościowość metalu. Kolor kulki oznacza pierwiastek.'
  - id: anion
    name: Anion reszty kwasowej
    text: 'Jon ujemny – reszta kwasu, która została po oderwaniu wodoru. Reszta z kilku atomów (np. $\text{SO}_4^{2-}$) jest **jednym** jonem: ładunek ma cała grupa w przerywanej obwódce.'
  - id: bilans
    name: Bilans ładunków
    text: 'Liczba jonów razy ładunek – osobno dla kationów i dla anionów. W soli suma ładunków zawsze wynosi zero.'
  - id: wzor
    name: Wzór sumaryczny
    text: 'Indeksy mówią, ile jest jonów każdego rodzaju. Indeksu $1$ nie piszemy. W octanach metal stoi na końcu wzoru.'
  - id: nazwa
    name: Nazwa soli
    text: 'Nazwa reszty kwasowej (chlorek, azotan(V), siarczan(VI), węglan, fosforan(V), octan) i nazwa metalu w dopełniaczu. Przy żelazie i miedzi dopisujemy wartościowość w nawiasie.'
```

Kiedy kation metalu spotka anion reszty kwasowej, powstaje **sól** – twardy, regularny kryształ o **budowie jonowej**! Najprostszy przykład to właśnie sól kuchenna: kation sodu $\text{Na}^+$ i anion chlorkowy $\text{Cl}^-$ układają się na przemian w sześcianik kryształu o wzorze $\text{NaCl}$.

```callout
kind: definicja
title: Sól
text: '**Sole** to związki chemiczne o **budowie jonowej**, zbudowane z **kationów metali** oraz **anionów reszt kwasowych**. Cały kryształ soli jest elektrycznie obojętny – suma ładunków dodatnich kationów jest zawsze równa sumie ładunków ujemnych anionów.'
```

## Sześć kwasów, sześć rodzin soli – kompletna mapa nazw

Każdy z sześciu poznanych kwasów daje własną „rodzinę” soli. Zapamiętaj dwie proste reguły końcówek:
- sole **kwasu beztlenowego** ($\text{HCl(aq)}$) mają końcówkę **-ek** (**chlorki**),
- sole **kwasów tlenowych** mają końcówkę **-an** (**azotany(V)**, **siarczany(VI)**, **węglany**, **fosforany(V)**, **octany**) – z zachowaniem cyfry rzymskiej z nazwy kwasu!

| Kwas macierzysty | Anion reszty kwasowej | Wartościowość reszty | Nazwa soli (rodzina) | Przykład wzoru i nazwy |
|---|---|---|---|---|
| $\text{HCl(aq)}$ kwas chlorowodorowy | $\text{Cl}^-$ | I | **chlorki** | $\text{NaCl}$ – chlorek sodu |
| $\text{HNO}_3$ kwas azotowy(V) | $\text{NO}_3^-$ | I | **azotany(V)** | $\text{KNO}_3$ – azotan(V) potasu |
| $\text{H}_2\text{SO}_4$ kwas siarkowy(VI) | $\text{SO}_4^{2-}$ | II | **siarczany(VI)** | $\text{MgSO}_4$ – siarczan(VI) magnezu |
| $\text{H}_2\text{CO}_3$ kwas węglowy | $\text{CO}_3^{2-}$ | II | **węglany** | $\text{CaCO}_3$ – węglan wapnia |
| $\text{H}_3\text{PO}_4$ kwas fosforowy(V) | $\text{PO}_4^{3-}$ | III | **fosforany(V)** | $\text{Ca}_3(\text{PO}_4)_2$ – fosforan(V) wapnia |
| $\text{CH}_3\text{COOH}$ kwas octowy | $\text{CH}_3\text{COO}^-$ | I | **octany** | $\text{CH}_3\text{COONa}$ – octan sodu |

```callout
kind: uwaga
title: 'Wyjątkowa kolejność zapisu w octanach!'
text: 'W solach kwasów nieorganicznych piszemy najpierw metal, a potem resztę kwasową (np. $\text{NaCl}$, $\text{CaCO}_3$). W solach kwasu octowego (organicznego) symbol metalu wstawiamy **na samym końcu**, dokładnie w miejsce oderwanego atomu wodoru: **$\text{CH}_3\text{COONa}$** (octan sodu), **$\text{CH}_3\text{COOK}$** (octan potasu). Jeśli metal ma wartościowość II lub III, bierzemy całą resztę octanową w nawias: **$(\text{CH}_3\text{COO})_2\text{Ca}$** (octan wapnia)!'
```

## Jak ułożyć wzór sumaryczny soli z nazwy?

Wszystko sprowadza się do jednej, niezwykle eleganckiej zasady: **ładunki dodatnie i ujemne muszą się znieść do zera**. W praktyce świetnie działa znana Ci już **reguła krzyża** dla wartościowości!

```scene
model: chemia/sole-skladanka
title: 'Reguła krzyża i jony – ten sam wzór'
caption: 'Liczby nad symbolami to wartościowości. Różowa kreska przenosi wartościowość metalu, niebieska – wartościowość reszty. U góry te same jony z ładunkami: bilans musi dać zero. Wielkości drobin są umowne.'
height: 480
params: { widok: skladanka }
controls:
  - id: metal
    label: Kation metalu
    type: choice
    options: [{ value: na, label: 'Na⁺' }, { value: k, label: 'K⁺' }, { value: ca, label: 'Ca²⁺' }, { value: mg, label: 'Mg²⁺' }, { value: al, label: 'Al³⁺' }, { value: fe, label: 'Fe³⁺' }, { value: cu, label: 'Cu²⁺' }]
  - id: reszta
    label: Anion reszty kwasowej
    type: choice
    options: [{ value: cl, label: 'Cl⁻' }, { value: no3, label: 'NO₃⁻' }, { value: so4, label: 'SO₄²⁻' }, { value: co3, label: 'CO₃²⁻' }, { value: po4, label: 'PO₄³⁻' }, { value: ch3coo, label: 'CH₃COO⁻' }]
  - { id: buduj, label: Układam samodzielnie, type: toggle, value: false }
steps:
  - title: Na krzyż
    text: 'Glin ma wartościowość **III**, reszta $\text{SO}_4$ – **II**. Różowa trójka schodzi pod resztę, niebieska dwójka pod glin: $\text{Al}_2$ i $(\text{SO}_4)_3$.'
    state: { metal: al, reszta: so4, etap: 3, buduj: false }
    focus: krzyz
  - title: Nawias
    text: 'Reszta $\text{SO}_4$ jest wieloatomowa i bierzemy ją trzy razy – dlatego nawias: $\text{Al}_2(\text{SO}_4)_3$.'
    state: { metal: al, reszta: so4, etap: 4, buduj: false }
    focus: wzor
  - title: Sprawdzenie jonami
    text: 'U góry są właśnie 2 kationy $\text{Al}^{3+}$ i 3 aniony $\text{SO}_4^{2-}$: $2 \cdot (+3) + 3 \cdot (-2) = +6 - 6 = 0$. Krzyż dał dobry wzór.'
    state: { metal: al, reszta: so4, etap: 4, buduj: false }
    focus: bilans
  - title: Skracamy
    text: 'Magnez **II**, reszta $\text{SO}_4$ **II**. Krzyż daje $\text{Mg}_2(\text{SO}_4)_2$, ale obie liczby dzielą się przez $2$ – skracamy do $\text{MgSO}_4$. Jonów jest po jednym.'
    state: { metal: mg, reszta: so4, etap: 4, buduj: false }
  - title: Trzy i dwa
    text: 'Wapń **II**, reszta $\text{PO}_4$ **III**: trzy kationy $\text{Ca}^{2+}$ i dwa aniony $\text{PO}_4^{3-}$. Wzór $\text{Ca}_3(\text{PO}_4)_2$ – **fosforan(V) wapnia**, minerał kości i zębów.'
    state: { metal: ca, reszta: po4, etap: 5, buduj: false }
  - title: Metal o zmiennej wartościowości
    text: 'We wzorze $\text{CuSO}_4$ indeksy $2$ i $2$ zostały skrócone. Miedź ma tu wartościowość **II** i trzeba ją podać w nazwie: **siarczan(VI) miedzi(II)**.'
    state: { metal: cu, reszta: so4, etap: 5, buduj: false }
    focus: nazwa
  - title: Octany
    text: 'W soli kwasu octowego metal stoi **na końcu** wzoru, w miejscu oderwanego atomu wodoru: $\text{CH}_3\text{COONa}$ – octan sodu.'
    state: { metal: na, reszta: ch3coo, etap: 5, buduj: false }
  - title: Twoja kolej
    text: 'Tryb „Układam samodzielnie”: kation potasu i anion fosforanowy(V). Dobierz jony przyciskami, a potem sprawdź się na innych parach pod sceną.'
    state: { metal: k, reszta: po4, etap: 5, buduj: true }
parts:
  - id: krzyz
    name: Reguła krzyża
    text: 'Wartościowość metalu staje się indeksem reszty kwasowej, a wartościowość reszty – indeksem metalu. Potem sprawdzamy, czy indeksy da się skrócić.'
  - id: wzor
    name: Wzór sumaryczny
    text: 'Indeksu $1$ nie piszemy, wspólny dzielnik indeksów skracamy, a wieloatomową resztę wziętą więcej niż raz bierzemy w nawias. W octanach metal stoi na końcu.'
  - id: nazwa
    name: Nazwa soli
    text: 'Nazwa reszty kwasowej i nazwa metalu w dopełniaczu. Cyfrę rzymską dopisujemy tylko przy metalu o zmiennej wartościowości (żelazo, miedź).'
  - id: kation
    name: Kationy metalu
    text: 'Tyle kationów, ile wynosi indeks metalu we wzorze. Ładunek każdego jest równy wartościowości metalu.'
  - id: anion
    name: Aniony reszty kwasowej
    text: 'Tyle anionów, ile wynosi indeks reszty. Reszta wieloatomowa to jeden jon z ładunkiem całej grupy.'
  - id: bilans
    name: Bilans ładunków
    text: 'Suma ładunków kationów i anionów musi wynosić zero – to sprawdzian każdego wzoru soli.'
```

```steps
title: 'Układanie wzoru soli krok po kroku – przykład: siarczan(VI) glinu'
steps:
  - icon: 1️⃣
    title: Zapisz symbol metalu i wzór reszty kwasowej
    text: 'Metal to glin ($\text{Al}$), a reszta kwasu siarkowego(VI) to $\text{SO}_4$. Piszemy obok siebie: $\text{Al}$ oraz $\text{SO}_4$.'
  - icon: 2️⃣
    title: Określ wartościowości (ładunki jonów)
    text: 'Glin (13. grupa) ma stałą wartościowość **III** ($\text{Al}^{3+}$). Reszta $\text{SO}_4$ ma wartościowość **II** ($\text{SO}_4^{2-}$).'
  - icon: 3️⃣
    title: Przenieś liczby na krzyż i pamiętaj o nawiasie!
    text: 'Dwójka z reszty idzie w dół przy glinie ($\text{Al}_2$), a trójka z glinu w dół przy całej reszcie siarczanowej. Ponieważ reszta $\text{SO}_4$ jest wieloatomowa i bierzemy ją trzy razy, zamykamy ją w nawias: **$\text{Al}_2(\text{SO}_4)_3$**.'
  - icon: 4️⃣
    title: Sprawdź, czy indeksy można skrócić!
    text: 'Liczby $2$ i $3$ nie dzielą się przez wspólną liczbę większą od $1$, więc wzór jest gotowy. Uwaga: gdyby indeksy wyszły równe (np. $2$ i $2$ w $\text{CaSO}_4$ albo $3$ i $3$ w $\text{AlPO}_4$), **zawsze je skracamy** do $1$ i nie stawiamy nawiasów!'
done: 'Bilans ładunków: 2 · (+3) + 3 · (−2) = +6 − 6 = 0. Perfekcyjnie!'
```

Zobacz schematy „krzyżówki” dla trzech wzorów, które sprawiają uczniom najwięcej radości (i kłopotów, gdy zapomni się o nawiasach):

```text
1. fosforan(V) wapnia        2. siarczan(VI) glinu         3. azotan(V) żelaza(III)
     II       III                 III      II                   III      I
     Ca       PO4                 Al       SO4                  Fe       NO3
       \     /                      \     /                       \     /
        \   /                        \   /                         \   /
         \ /                          \ /                           \ /
          X                            X                             X
         / \                          / \                           / \
     Ca3(PO4)2                    Al2(SO4)3                     Fe(NO3)3

  3*(+2) + 2*(-3) = 0          2*(+3) + 3*(-2) = 0           1*(+3) + 3*(-1) = 0
```

```callout
kind: wskazowka
title: Kiedy stawiamy nawias we wzorze soli, a kiedy NIE?
text: 'Nawias stawiamy **wyłącznie** wtedy, gdy spełnione są oba warunki naraz: 1) reszta kwasowa składa się z więcej niż jednego atomu ($\text{NO}_3$, $\text{SO}_4$, $\text{CO}_3$, $\text{PO}_4$, $\text{CH}_3\text{COO}$) ORAZ 2) za tą resztą wypada indeks **większy niż 1**. Dlatego piszemy $\text{CaCl}_2$ (bez nawiasu – chlor to jeden atom!), $\text{Na}_2\text{SO}_4$ (bez nawiasu – jest tylko jedna grupa $\text{SO}_4$!), ale już $\text{Fe(NO}_3)_3$ i $\text{Ca}_3(\text{PO}_4)_2$ (z nawiasem!).'
```

## Jak nazwać sól na podstawie jej wzoru?

Nazwa każdej soli składa się z dwóch członów:

$$
\text{[nazwa reszty kwasowej]} + \text{[nazwa metalu w dopełniaczu]} + \text{[(ewentualna wartościowość metalu)]}
$$

Gdy metal ma **stałą wartościowość** (1. grupa, 2. grupa lub glin $\text{Al}$), nie piszemy przy nim cyfry rzymskiej:
- $\text{Na}_2\text{CO}_3$ – **węglan sodu**,
- $\text{CaCl}_2$ – **chlorek wapnia**,
- $\text{AlPO}_4$ – **fosforan(V) glinu**.

Gdy metal ma **zmienną wartościowość** (np. żelazo $\text{Fe}$, miedź $\text{Cu}$), musimy ją **obliczyć ze wzoru** za pomocą prostego bilansu ładunków! Zobacz dwa przykłady:

```derivation
title: 'Przykłady – Wyznaczanie wartościowości metalu z bilansu ładunków'
intro: 'W każdej soli suma ładunków dodatnich kationów i ujemnych anionów wynosi dokładnie zero.'
steps:
  - label: 'Przykład 1 – $\text{Fe(NO}_3)_3$: ładunek trzech anionów $\text{NO}_3^-$'
    text: 'Reszta $\text{NO}_3^-$ ma ładunek $1-$, a we wzorze są trzy takie grupy:'
    eq: '3 \cdot (-1) = -3'
    op: 'Dobieramy ładunek jednego kationu żelaza tak, aby suma wyniosła $0$'
    why: 'Jeden kation żelaza musi w całości zrównoważyć ładunek $-3$ trzech reszt azotanowych(V).'
  - label: 'Bilans ładunków w $\text{Fe(NO}_3)_3$'
    eq: '(+3) + (-3) = 0'
    note: 'Kation ma ładunek $3+$ ($\text{Fe}^{3+}$), czyli żelazo ma wartościowość **III**. Nazwa soli: **azotan(V) żelaza(III)**.'
  - label: 'Przykład 2 – $\text{CuSO}_4$: ładunek jednego anionu $\text{SO}_4^{2-}$'
    text: 'Reszta $\text{SO}_4^{2-}$ ma ładunek $2-$, a we wzorze jest tylko jedna taka grupa:'
    eq: '1 \cdot (-2) = -2'
    op: 'Dobieramy ładunek jednego kationu miedzi tak, aby suma wyniosła $0$'
    why: 'We wzorze jest jeden atom miedzi na jedną dwuwartościową resztę (indeksy $2$ i $2$ zostały skrócone).'
  - label: 'Bilans ładunków w $\text{CuSO}_4$'
    eq: '(+2) + (-2) = 0'
    note: 'Kation ma ładunek $2+$ ($\text{Cu}^{2+}$), czyli miedź ma wartościowość **II**. Nazwa soli: **siarczan(VI) miedzi(II)**.'
result: 'Z bilansu ładunków: $\text{Fe(NO}_3)_3$ to **azotan(V) żelaza(III)**, a $\text{CuSO}_4$ to **siarczan(VI) miedzi(II)**.'
```

```callout
kind: uwaga
title: 'Nie daj się nabrać na skrócone indeksy!'
text: 'Widząc wzór $\text{FeSO}_4$ albo $\text{CuCO}_3$, łatwo pomyśleć: „skoro nie ma żadnych cyfr przy metalu ani przy reszcie, to metal ma wartościowość I”. Błąd! Reszty $\text{SO}_4^{2-}$ i $\text{CO}_3^{2-}$ są **dwuwartościowe**, więc jeden atom metalu równoważący jedną taką resztę musi mieć wartościowość **II**! Dlatego $\text{FeSO}_4$ to **siarczan(VI) żelaza(II)**, a $\text{CuCO}_3$ to **węglan miedzi(II)**.'
```

## Intensywny trening: wzory i nazwy soli

Przećwicz wszystkie typy soli – od prostych chlorków po octany i wzory z nawiasami!

```match
title: Połącz wzór soli z jej poprawną nazwą
pairs:
  - { left: '$\text{Ca}_3(\text{PO}_4)_2$', right: 'fosforan(V) wapnia' }
  - { left: '$\text{Al}_2(\text{SO}_4)_3$', right: 'siarczan(VI) glinu' }
  - { left: '$\text{Fe(NO}_3)_3$', right: 'azotan(V) żelaza(III)' }
  - { left: '$(\text{CH}_3\text{COO})_2\text{Ca}$', right: 'octan wapnia' }
  - { left: '$\text{CuCl}_2$', right: 'chlorek miedzi(II)' }
  - { left: '$\text{Na}_2\text{CO}_3$', right: 'węglan sodu' }
```

```reveal
title: 'Trening 1: Zapisz wzory sumaryczne sześciu soli'
prompt: 'Na podstawie nazw ułóż poprawne wzory sumaryczne: a) chlorek wapnia, b) azotan(V) żelaza(III), c) siarczan(VI) glinu, d) węglan potasu, e) fosforan(V) wapnia, f) octan magnezu.'
hint: 'Sprawdź wartościowość każdej reszty z tabeli: $\text{Cl}$ (I), $\text{NO}_3$ (I), $\text{SO}_4$ (II), $\text{CO}_3$ (II), $\text{PO}_4$ (III), $\text{CH}_3\text{COO}$ (I). W octanie metal zapisz na końcu!'
answer: |
  - **a)** **$\text{CaCl}_2$** ($\text{Ca}^{2+}$ i $2\,\text{Cl}^-$)
  - **b)** **$\text{Fe(NO}_3)_3$** ($\text{Fe}^{3+}$ i $3\,\text{NO}_3^-$)
  - **c)** **$\text{Al}_2(\text{SO}_4)_3$** ($2\,\text{Al}^{3+}$ i $3\,\text{SO}_4^{2-}$)
  - **d)** **$\text{K}_2\text{CO}_3$** ($2\,\text{K}^+$ i $\text{CO}_3^{2-}$)
  - **e)** **$\text{Ca}_3(\text{PO}_4)_2$** ($3\,\text{Ca}^{2+}$ i $2\,\text{PO}_4^{3-}$)
  - **f)** **$(\text{CH}_3\text{COO})_2\text{Mg}$** ($2\,\text{CH}_3\text{COO}^-$ i $\text{Mg}^{2+}$)
```

```reveal
title: 'Trening 2: Nazwij sześć soli na podstawie wzorów'
prompt: 'Podaj pełne, poprawne nazwy następujących soli: a) $\text{MgSO}_4$, b) $\text{FeCl}_2$, c) $\text{Cu(NO}_3)_2$, d) $\text{Na}_3\text{PO}_4$, e) $\text{Al}_2(\text{CO}_3)_3$, f) $\text{CH}_3\text{COOK}$.'
hint: 'Pamiętaj, przy których metalach NIE wpisujemy wartościowości (grupy 1., 2. i glin), a przy których musimy ją wyliczyć i wpisać w nawiasie (żelazo, miedź).'
answer: |
  - **a)** **siarczan(VI) magnezu** (magnez ma stałą wartościowość II)
  - **b)** **chlorek żelaza(II)** (dwa aniony $\text{Cl}^-$ dają ładunek $2-$, więc żelazo ma wartościowość II)
  - **c)** **azotan(V) miedzi(II)** (dwa aniony $\text{NO}_3^-$ dają $2-$, więc miedź ma II)
  - **d)** **fosforan(V) sodu** (sód ma stałą wartościowość I)
  - **e)** **węglan glinu** (glin ma stałą wartościowość III)
  - **f)** **octan potasu** (potas ma stałą wartościowość I)
```

```flashcards
title: Szybka rozgrzewka – jaka sól powstaje z tych jonów?
cards:
  - { front: '$\text{K}^+$ oraz $\text{NO}_3^-$', back: '$\text{KNO}_3$ – azotan(V) potasu' }
  - { front: '$\text{Ca}^{2+}$ oraz $\text{SO}_4^{2-}$', back: '$\text{CaSO}_4$ – siarczan(VI) wapnia (indeksy $2$ i $2$ skracamy!)' }
  - { front: '$\text{Fe}^{3+}$ oraz $\text{Cl}^-$', back: '$\text{FeCl}_3$ – chlorek żelaza(III)' }
  - { front: '$\text{Na}^+$ oraz $\text{PO}_4^{3-}$', back: '$\text{Na}_3\text{PO}_4$ – fosforan(V) sodu' }
  - { front: '$\text{Al}^{3+}$ oraz $\text{NO}_3^-$', back: '$\text{Al(NO}_3)_3$ – azotan(V) glinu' }
  - { front: '$\text{Na}^+$ oraz $\text{CH}_3\text{COO}^-$', back: '$\text{CH}_3\text{COONa}$ – octan sodu' }
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o budowie, wzorach i nazwach soli
questions:
  - question: 'Z jakich drobin zbudowane są wszystkie poznane w tej lekcji sole?'
    options:
      - text: 'Z kationów metali oraz anionów reszt kwasowych (tworzą kryształy jonowe).'
        correct: true
      - text: 'Z kationów wodoru $\text{H}^+$ oraz anionów wodorotlenkowych $\text{OH}^-$.'
        feedback: 'Kationy $\text{H}^+$ i aniony $\text{OH}^-$ tworzą po połączeniu cząsteczkę wody, a nie sól!'
      - text: 'Wyłącznie z atomów sodu i chloru.'
        feedback: '$\text{NaCl}$ (sól kuchenna) to tylko jeden z tysięcy przykładów soli.'
  - question: 'Który wzór sumaryczny należy do **fosforanu(V) wapnia**?'
    options:
      - text: '$\text{Ca}_3(\text{PO}_4)_2$'
        correct: true
      - text: '$\text{Ca}_2(\text{PO}_4)_3$'
        feedback: 'Sprawdź bilans ładunków! Wapń ma wartościowość II ($\text{Ca}^{2+}$), a reszta $\text{PO}_4^{3-}$ ma III – na krzyż dwójka idzie za nawias, a trójka przy wapniu.'
      - text: '$\text{Ca}_3\text{PO}_{42}$'
        feedback: 'Brakuje nawiasu wokół wieloatomowej reszty fosforanowej – bez nawiasu zapis sugeruje aż 42 atomy tlenu!'
  - question: 'Jak poprawnie zapisać wzór sumaryczny **octanu wapnia**?'
    options:
      - text: '$(\text{CH}_3\text{COO})_2\text{Ca}$'
        correct: true
      - text: '$\text{Ca(CH}_3\text{COO)}_2$'
        feedback: 'W solach kwasu octowego metal zapisujemy tradycyjnie na końcu wzoru, w miejscu oderwanego atomu wodoru.'
      - text: '$\text{CH}_3\text{COOCa}_2$'
        feedback: 'Wapń ma wartościowość II, a reszta octanowa I, więc na jeden kation $\text{Ca}^{2+}$ przypadają dwie reszty octanowe.'
  - question: 'Jak brzmi poprawna nazwa soli o wzorze $\text{FeSO}_4$?'
    options:
      - text: 'siarczan(VI) żelaza(II)'
        correct: true
      - text: 'siarczan(VI) żelaza(I)'
        feedback: 'Uwaga na skrócone indeksy! Anion $\text{SO}_4^{2-}$ ma ładunek $2-$, więc pojedynczy kation żelaza musi mieć ładunek $2+$ (wartościowość II).'
      - text: 'siarczan(VI) żelaza'
        feedback: 'Żelazo ma zmienną wartościowość (II lub III), więc w nazwie trzeba dopisać cyfrę rzymską w nawiasie.'
  - question: 'Który wzór soli jest zapisany **błędnie** (wymaga skrócenia indeksów albo poprawy nawiasów)?'
    options:
      - text: '$\text{Mg}_2(\text{CO}_3)_2$'
        correct: true
      - text: '$\text{Al}_2(\text{SO}_4)_3$'
        feedback: 'Ten wzór jest w pełni poprawny – indeksów 2 i 3 nie da się skrócić.'
      - text: '$\text{Fe(NO}_3)_3$'
        feedback: 'Ten wzór jest w pełni poprawny – jeden trójwartościowy kation żelaza(III) łączy się z trzema jednowartościowymi resztami $\text{NO}_3^-$.'
  - question: 'Z jakich jonów składa się sól o wzorze $\text{Al}_2(\text{SO}_4)_3$?'
    options:
      - text: 'z kationów glinu $\text{Al}^{3+}$ oraz anionów siarczanowych(VI) $\text{SO}_4^{2-}$'
        correct: true
      - text: 'z kationów glinu $\text{Al}^{2+}$ oraz anionów siarczanowych(VI) $\text{SO}_4^{3-}$'
        feedback: 'Indeksy przenosimy na krzyż! Dwójka przy glinie pochodzi od ładunku anionu $\text{SO}_4^{2-}$, a trójka za nawiasem od ładunku kationu $\text{Al}^{3+}$.'
      - text: 'z atomów glinu, siarki i tlenu bez ładunku elektrycznego'
        feedback: 'Sole mają budowę jonową – tworzą je dodatnie kationy metalu i ujemne aniony reszty kwasowej.'
```

## Podsumowanie

- **Sole** to związki o **budowie jonowej**, zbudowane z **kationów metali** oraz **anionów reszt kwasowych**.
- Sześć poznanych kwasów tworzy sześć głównych rodzin soli: **chlorki** ($\text{Cl}^-$, I), **azotany(V)** ($\text{NO}_3^-$, I), **siarczany(VI)** ($\text{SO}_4^{2-}$, II), **węglany** ($\text{CO}_3^{2-}$, II), **fosforany(V)** ($\text{PO}_4^{3-}$, III) oraz **octany** ($\text{CH}_3\text{COO}^-$, I).
- Wzory soli układamy tak, aby suma ładunków dodatnich i ujemnych wynosiła zero (reguła krzyża). Wieloatomową resztę kwasową bierzemy w **nawias**, jeśli jej indeks jest większy od $1$ (np. $\text{Ca}_3(\text{PO}_4)_2$, $\text{Al}_2(\text{SO}_4)_3$, $\text{Fe(NO}_3)_3$), a wspólne dzielniki indeksów zawsze skracamy ($\text{CaSO}_4$, $\text{AlPO}_4$).
- W **octanach** metal zapisujemy na końcu wzoru, w miejscu oderwanego atomu wodoru: $\text{CH}_3\text{COONa}$, $(\text{CH}_3\text{COO})_2\text{Ca}$.
- Nazywając sól ze wzoru, sprawdzamy, czy metal ma zmienną wartościowość (np. $\text{Fe}$, $\text{Cu}$) – wtedy wyliczamy jego wartościowość z bilansu ładunków i dopisujemy cyfrę rzymską w nawiasie.
