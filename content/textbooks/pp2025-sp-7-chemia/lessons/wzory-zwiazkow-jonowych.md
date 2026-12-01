---
title: "Wzory związków jonowych: układanka ładunków"
requirements: ["II.10"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz wzór sumaryczny związku jonowego na podstawie wzorów kationów i anionów, które go tworzą,'
  - 'zastosujesz zasadę elektrycznej obojętności oraz skracania stosunku jonów do najprostszych liczb całkowitych,'
  - 'odczytasz wzory kationów i anionów budujących dwupierwiastkowy związek jonowy na podstawie jego wzoru sumarycznego.'
keywords: [związek jonowy, wzór sumaryczny, kation, anion, obojętność elektryczna]
---

## Gra w zerowanie bilansu

Wyobraź sobie elektroniczną wagę albo tablicę wyników w grze, na której zbierasz punkty dodatnie i ujemne. Jeśli na koniec rundy wynik musi wynieść dokładnie **zero**, to pojedynczy klocek $+2$ trzeba zrównoważyć dwoma klockami $-1$. A jeśli masz klocki $+3$ i $-2$? Wtedy najprostszy remis daje dopiero para klocków $+3$ (razem $+6$) i trójka klocków $-2$ (razem $-6$).

Dokładnie w tę samą grę gra przyroda, gdy układa kryształy związków jonowych! Kationy wnoszą ładunki dodatnie, a aniony – ładunki ujemne. Gdyby w zwykłej łyżeczce soli kuchennej albo kredy zostało choć trochę nieskompensowanych ładunków jednego znaku, poraziłaby prądem jak piorun. Dlatego **każdy związek jonowy jako całość jest elektrycznie obojętny**: łączny ładunek wszystkich kationów musi dokładnie równoważyć łączny ładunek wszystkich anionów.

```callout
kind: zapamietaj
title: Złota zasada związków jonowych
text: 'W każdym związku jonowym suma ładunków dodatnich kationów i ładunków ujemnych anionów wynosi **zero**. Wzór sumaryczny związku jonowego podaje **najprostszy stosunek liczbowy jonów**, przy którym ten bilans się zeruje.'
```

## Jak zapisać wzór związku jonowego z podanych jonów?

Zanim ułożymy pierwsze wzory, zapamiętaj trzy proste zasady zapisu:
1. Na **pierwszym miejscu** zapisujemy zawsze symbol **kationu** (zwykle metalu), a na **drugim** symbol **anionu** (niemetalu).
2. W gotowym wzorze związku jonowego **nie piszemy już znaków $+$ ani $-$** (ani ładunków w indeksie górnym) – cały związek jest już elektrycznie obojętny.
3. Indeksu dolnego równego **$1$** nie zapisujemy.

```scene
model: chemia/ukladanka-wartosciowosci
title: Układanka ładunków
caption: 'Każdy jon ma tyle żetonów + albo −, ile wynosi jego ładunek. Żetony łączą się w pary; żeton bez pary ma przerywaną obwódkę. Przyciskami − i + dobieraj liczbę kationów i anionów – gdy suma wyjdzie 0, pojawi się wzór, zawsze w najprostszym stosunku jonów.'
height: 460
params: { tryb: jony, kation: Na+, anion: Cl-, kationy: 1, aniony: 1 }
controls:
  - id: kation
    label: Kation
    type: choice
    value: Na+
    options:
      - { value: Na+, label: Na⁺ }
      - { value: K+, label: K⁺ }
      - { value: Mg2+, label: Mg²⁺ }
      - { value: Ca2+, label: Ca²⁺ }
      - { value: Al3+, label: Al³⁺ }
      - { value: Fe2+, label: Fe²⁺ }
      - { value: Fe3+, label: Fe³⁺ }
  - id: anion
    label: Anion
    type: choice
    value: Cl-
    options:
      - { value: Cl-, label: Cl⁻ }
      - { value: Br-, label: Br⁻ }
      - { value: O2-, label: O²⁻ }
      - { value: S2-, label: S²⁻ }
      - { value: N3-, label: N³⁻ }
steps:
  - title: 'Na⁺ i Cl⁻'
    text: 'Jeden żeton „+” i jeden „−” tworzą parę. Suma $(+1) + (-1) = 0$, więc wzór to $\text{NaCl}$.'
    state: { kation: Na+, anion: Cl-, kationy: 1, aniony: 1 }
  - title: 'Mg²⁺ i jeden Cl⁻'
    text: 'Kation magnezu ma dwa żetony „+”, a anion chlorkowy tylko jeden „−”. Jeden żeton „+” zostaje bez pary: suma $+1$.'
    state: { kation: Mg2+, anion: Cl-, kationy: 1, aniony: 1 }
  - title: 'MgCl₂'
    text: 'Drugi anion $\text{Cl}^-$ zamyka bilans: $1 \cdot (+2) + 2 \cdot (-1) = 0$. Wzór: $\text{MgCl}_2$.'
    state: { kation: Mg2+, anion: Cl-, kationy: 1, aniony: 2 }
  - title: 'Na₂O'
    text: 'Teraz odwrotnie: anion $\text{O}^{2-}$ ma dwa żetony „−”, więc potrzebuje **dwóch** kationów $\text{Na}^+$.'
    state: { kation: Na+, anion: O2-, kationy: 2, aniony: 1 }
  - title: 'Al³⁺ i O²⁻'
    text: 'Najmniejsza wspólna wielokrotność $3$ i $2$ to $6$: dwa kationy $\text{Al}^{3+}$ dają $+6$, trzy aniony $\text{O}^{2-}$ dają $-6$. Wzór: $\text{Al}_2\text{O}_3$.'
    state: { kation: Al3+, anion: O2-, kationy: 2, aniony: 3 }
  - title: Skracamy do najprostszego stosunku
    text: 'Dwa $\text{Ca}^{2+}$ i dwa $\text{S}^{2-}$ też dają sumę $0$, ale wzór podaje **najprostszy** stosunek: $2 : 2 \to 1 : 1$, czyli $\text{CaS}$, a nie $\text{Ca}_2\text{S}_2$.'
    state: { kation: Ca2+, anion: S2-, kationy: 2, aniony: 2 }
  - title: Twoja kolej
    text: 'Kation $\text{Al}^{3+}$ i anion $\text{S}^{2-}$. Ile kationów i ile anionów potrzeba, żeby suma ładunków wyniosła $0$?'
    state: { kation: Al3+, anion: S2-, kationy: 1, aniony: 1 }
parts:
  - id: jony
    name: Jony i żetony ładunku
    text: 'Kationy u góry, aniony u dołu. Każdy żeton to jeden ładunek; linia łączy parę „+” i „−”, które się znoszą. Żeton bez pary ma przerywaną obwódkę.'
  - id: bilans
    name: Bilans ładunków
    text: 'Liczba jonów razy ładunek – dla kationów i anionów razem. W związku jonowym suma musi wynosić 0.'
  - id: wzor
    name: Wzór i nazwa
    text: 'Pojawia się, gdy suma ładunków wynosi 0: kation pierwszy, bez znaków ładunku, w najprostszym stosunku jonów.'
  - id: kationy
    name: Liczba kationów
    text: 'Przyciski − i + odejmują albo dodają jeden kation.'
  - id: aniony
    name: Liczba anionów
    text: 'Przyciski − i + odejmują albo dodają jeden anion.'
```

Prześledź pięć najważniejszych wariantów układanki ładunków w tabeli poniżej:

| Kation i anion | Bilans ładunków (ma wyjść $0$) | Liczba kationów i anionów | Gotowy wzór |
|---|---|---|---|
| $\text{Na}^+$ i $\text{Cl}^-$ | $1 \cdot (+1) + 1 \cdot (-1) = 0$ | $1$ kation $\text{Na}^+$, $1$ anion $\text{Cl}^-$ | $\text{NaCl}$ |
| $\text{Mg}^{2+}$ i $\text{Cl}^-$ | $1 \cdot (+2) + 2 \cdot (-1) = 0$ | $1$ kation $\text{Mg}^{2+}$, $2$ aniony $\text{Cl}^-$ | $\text{MgCl}_2$ |
| $\text{Na}^+$ i $\text{O}^{2-}$ | $2 \cdot (+1) + 1 \cdot (-2) = 0$ | $2$ kationy $\text{Na}^+$, $1$ anion $\text{O}^{2-}$ | $\text{Na}_2\text{O}$ |
| $\text{Al}^{3+}$ i $\text{O}^{2-}$ | $2 \cdot (+3) + 3 \cdot (-2) = +6 - 6 = 0$ | $2$ kationy $\text{Al}^{3+}$, $3$ aniony $\text{O}^{2-}$ | $\text{Al}_2\text{O}_3$ |
| $\text{Ca}^{2+}$ i $\text{S}^{2-}$ | $1 \cdot (+2) + 1 \cdot (-2) = 0$ | $1$ kation $\text{Ca}^{2+}$, $1$ anion $\text{S}^{2-}$ | $\text{CaS}$ |

Przyjrzyj się uważnie dwóm ostatnim wierszom – kryją najważniejsze wskazówki. Najpierw zobacz krok po kroku, jak dobrać liczby jonów dla $\text{Al}^{3+}$ i $\text{O}^{2-}$:

```derivation
title: 'Wzór z jonów glinu i tlenu'
intro: 'Dane: kation $\text{Al}^{3+}$ (ładunek $+3$) i anion $\text{O}^{2-}$ (ładunek $-2$). Szukane: wzór związku jonowego.'
idea: 'Związek jonowy jako całość jest obojętny: elektrony, które oddały atomy glinu, przyjęły atomy tlenu – żaden nie zginął, więc plusów i minusów jest razem tyle samo. Każdy żeton $+$ ma swój żeton $-$ do pary. Szukamy najmniejszej liczby, którą da się złożyć i z trójek (kationy), i z dwójek (aniony).'
steps:
  - eq: '\text{NWW}(3, 2) = 6'
    op: 'Dobieramy liczbę kationów i anionów'
    why: 'Kationów po $+3$ potrzeba $6 : 3 = 2$, a anionów po $-2$ potrzeba $6 : 2 = 3$.'
  - eq: |
      \begin{aligned}
      2 \cdot (+3) &= +6 \\
      3 \cdot (-2) &= -6
      \end{aligned}
    op: 'Sprawdzamy bilans całego związku'
    why: 'Sześć plusów i sześć minusów – każdy żeton ma parę, więc suma wynosi zero.'
  - eq: '(+6) + (-6) = 0'
final: '\text{Al}_2\text{O}_3'
result: 'Potrzebujemy $2$ kationów $\text{Al}^{3+}$ i $3$ anionów $\text{O}^{2-}$. W gotowym wzorze nie piszemy już ładunków – cały związek jest obojętny.'
```

A w przypadku **$\text{Ca}^{2+}$ i $\text{S}^{2-}$** jeden kation ($+2$) i jeden anion ($-2$) zerują się od razu! Dlatego **nie piszemy $\text{Ca}_2\text{S}_2$**, lecz skracamy do najprostszego stosunku $1 : 1$ i otrzymujemy **$\text{CaS}$**. Tak samo z $\text{Mg}^{2+}$ i $\text{O}^{2-}$ powstaje **$\text{MgO}$**, a z $\text{Al}^{3+}$ i $\text{N}^{3-}$ powstaje **$\text{AlN}$**.

```steps
title: Jak ułożyć wzór związku jonowego w 4 krokach
steps:
  - icon: '1️⃣'
    title: Ustaw jony we właściwej kolejności
    text: 'Zapisz obok siebie kation (z przodu) i anion (z tyłu), np. $\text{Mg}^{2+}$ oraz $\text{Cl}^-$.'
  - icon: '2️⃣'
    title: Dopasuj liczby jonów tak, by ładunki się wyzerowały
    text: 'Sprawdź, ile kationów i ile anionów potrzeba, aby suma plusów równała się sumie minusów. Dla $\text{Mg}^{2+}$ i $\text{Cl}^-$ potrzeba $1$ kationu ($+2$) i $2$ anionów ($2 \cdot (-1) = -2$).'
  - icon: '3️⃣'
    title: Sprawdź, czy liczby nie mają wspólnego dzielnika
    text: 'Jeśli oba indeksy można podzielić przez tę samą liczbę (np. $2$ i $2$ jak w parze $\text{Ca}^{2+}$ i $\text{S}^{2-}$), skróć je do najprostszych liczb całkowitych.'
  - icon: '4️⃣'
    title: Zapisz czysty wzór bez znaków ładunków
    text: 'Przepisz symbole pierwiastków z indeksami dolnymi, pomijając jedynki oraz znaki $+$ i $-$. Gotowe: $\text{MgCl}_2$, $\text{CaS}$.'
done: Potrafię złożyć wzór każdego związku jonowego!
```

```callout
kind: wskazowka
title: Jakie jony proste najczęściej tworzą pierwiastki?
text: 'Układ okresowy bardzo ułatwia zapamiętanie ładunków prostych jonów: **grupa 1** daje kationy $+1$ ($\text{Li}^+, \text{Na}^+, \text{K}^+$), **grupa 2** daje $+2$ ($\text{Mg}^{2+}, \text{Ca}^{2+}, \text{Ba}^{2+}$), **grupa 13** (glin) daje $+3$ ($\text{Al}^{3+}$), **grupa 17** daje aniony $-1$ ($\text{F}^-, \text{Cl}^-, \text{Br}^-, \text{I}^-$), a tlen i siarka (**grupa 16**) tworzą w prostych związkach aniony $-2$ ($\text{O}^{2-}, \text{S}^{2-}$).'
```

## W drugą stronę: jakie jony kryją się w gotowym wzorze?

A teraz odwróćmy zagadkę! Masz przed sobą gotowy wzór dwupierwiastkowego związku jonowego – na przykład $\text{CaCl}_2$, $\text{K}_2\text{O}$ albo $\text{Fe}_2\text{O}_3$ – i chcesz wymienić jony, które go budują. Jak to zrobić bez zgadywania?

Klucz jest prosty: **wykorzystaj znany ładunek jednego z jonów** (zwykle anionu albo metalu z grupy 1 lub 2) i oblicz ładunek drugiego jonu z warunku, że suma musi dać **zero**!

```scene
model: chemia/ukladanka-wartosciowosci
title: Jaki ładunek ma kation?
caption: 'Wzór jest dany, a ładunek anionu znamy z układu okresowego. Zmieniaj ładunek kationu przyciskami − i +, aż suma wszystkich ładunków wyjdzie 0.'
height: 460
params: { tryb: jony, odczyt: KBr, q: 1 }
controls:
  - id: odczyt
    label: Wzór
    type: choice
    value: KBr
    options:
      - { value: KBr, label: KBr }
      - { value: CaCl2, label: CaCl₂ }
      - { value: Al2S3, label: Al₂S₃ }
      - { value: FeCl3, label: FeCl₃ }
      - { value: FeS, label: FeS }
steps:
  - title: KBr
    text: 'Brom tworzy anion $\text{Br}^-$. Jeden kation potasu z ładunkiem $+1$ od razu zeruje bilans: jony $\text{K}^+$ i $\text{Br}^-$.'
    state: { odczyt: KBr, q: 1 }
  - title: 'CaCl₂ – za mało plusów'
    text: 'Dwa aniony $\text{Cl}^-$ to razem $-2$. Kation z ładunkiem $+1$ nie wystarcza – suma wynosi $-1$. Podnieś ładunek kationu przyciskiem +.'
    state: { odczyt: CaCl2, q: 1 }
  - title: 'CaCl₂ – Ca²⁺'
    text: 'Przy ładunku $+2$ suma wynosi $0$. Związek budują jony $\text{Ca}^{2+}$ i $\text{Cl}^-$.'
    state: { odczyt: CaCl2, q: 2 }
  - title: 'Al₂S₃'
    text: 'Trzy aniony $\text{S}^{2-}$ to $-6$. Ładunek $+6$ dzieli się równo na dwa kationy glinu: po $+3$.'
    state: { odczyt: Al2S3, q: 3 }
  - title: 'FeCl₃'
    text: 'Żelazo bywa $\text{Fe}^{2+}$ albo $\text{Fe}^{3+}$. Trzy aniony $\text{Cl}^-$ dają $-3$, więc jedyny kation żelaza ma tu ładunek $+3$.'
    state: { odczyt: FeCl3, q: 3 }
  - title: 'Pułapka: FeS'
    text: 'Oba indeksy we wzorze to $1$, ale siarka w siarczkach tworzy anion $\text{S}^{2-}$. Jaki ładunek musi mieć kation żelaza? Sprawdź przyciskami.'
    state: { odczyt: FeS, q: 1 }
parts:
  - id: jony
    name: Jony i żetony ładunku
    text: 'Kationy u góry, aniony u dołu. Każdy żeton to jeden ładunek; linia łączy parę „+” i „−”, które się znoszą. Żeton bez pary ma przerywaną obwódkę.'
  - id: bilans
    name: Bilans ładunków
    text: 'Liczba jonów razy ładunek – dla kationów i anionów razem. W związku jonowym suma musi wynosić 0.'
  - id: wzor
    name: Wzór i nazwa
    text: 'Pojawia się, gdy suma ładunków wynosi 0: kation pierwszy, bez znaków ładunku, w najprostszym stosunku jonów.'
  - id: ladunek
    name: Ładunek kationu
    text: 'Przyciski − i + zmieniają ładunek kationu o 1 (od $+1$ do $+3$). Liczby jonów są ustalone przez wzór.'
```

Zobacz cztery przykłady krok po kroku – zacznijmy od najprostszego:

- **$\text{KBr}$ (bromek potasu):** pierwszy pierwiastek to potas (grupa 1, więc kation $\text{K}^+$), a drugi to brom (grupa 17, więc anion $\text{Br}^-$). Bilans $(+1) + (-1) = 0$ zgadza się od razu – związek budują jony **$\text{K}^+$ i $\text{Br}^-$**.

Gdy we wzorze pojawiają się indeksy większe od $1$ albo metal tworzący różne kationy, wygodnie zapisać obliczenie ładunku kationu $q$ w kolejnych liniach:

```derivation
title: 'Jony w chlorku wapnia'
intro: 'Dane: wzór $\text{CaCl}_2$; chlor (grupa 17) tworzy zawsze anion $\text{Cl}^-$. Szukane: ładunek $q$ kationu wapnia.'
idea: 'Suma ładunków wszystkich jonów we wzorze wynosi zero. Ładunek anionów znamy, więc ładunek kationu musi go dokładnie zrównoważyć – zapisujemy to jako równanie z niewiadomą $q$.'
steps:
  - eq: '2 \cdot (-1) = -2'
    op: 'Zapisujemy warunek obojętności'
    why: 'We wzorze są $2$ aniony $\text{Cl}^-$ i jeden kation wapnia. Jego ładunek $q$ razem z ładunkiem anionów musi dać zero.'
  - eq: 'q + (-2) = 0'
    op: 'Dodajemy $2$ do obu stron'
    why: 'Jak na wadze szalkowej: dokładamy po obu stronach to samo, więc równość zostaje, a po lewej zostaje samo $q$.'
  - eq: 'q = +2'
final: '\text{Ca}^{2+} \text{ i } \text{Cl}^-'
```

```derivation
title: 'Jony w siarczku glinu'
intro: 'Dane: wzór $\text{Al}_2\text{S}_3$; siarka w siarczkach tworzy anion $\text{S}^{2-}$. Szukane: ładunek $q$ kationu glinu.'
idea: 'Suma ładunków wszystkich jonów wynosi zero. Liczymy ładunek wszystkich anionów; dwa kationy glinu muszą go razem zrównoważyć – po równo, bo są jednakowe.'
steps:
  - eq: '3 \cdot (-2) = -6'
    op: 'Dwa kationy glinu muszą razem dać $+6$'
    why: 'Plusy i minusy muszą się znieść: naprzeciw $-6$ musi stanąć $+6$.'
  - eq: '2 \cdot q = +6'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Oba kationy glinu są jednakowe, więc każdy wnosi połowę ładunku $+6$.'
  - eq: 'q = +3'
final: '\text{Al}^{3+} \text{ i } \text{S}^{2-}'
```

```derivation
title: 'Jony w chlorku żelaza(III)'
intro: 'Dane: wzór $\text{FeCl}_3$; chlor tworzy anion $\text{Cl}^-$. Szukane: ładunek $q$ kationu żelaza.'
idea: 'Żelazo potrafi tworzyć różne kationy ($\text{Fe}^{2+}$ albo $\text{Fe}^{3+}$), więc jego ładunku nie odczytamy z układu okresowego. Zaczynamy od pewnego anionu $\text{Cl}^-$ i korzystamy z tego, że suma ładunków wynosi zero.'
steps:
  - eq: '3 \cdot (-1) = -3'
    op: 'Zapisujemy warunek obojętności'
    why: 'Jeden kation żelaza musi zrównoważyć cały ładunek trzech anionów.'
  - eq: 'q + (-3) = 0'
    op: 'Dodajemy $3$ do obu stron'
    why: 'Dokładamy po obu stronach to samo – równość zostaje, a po lewej zostaje samo $q$.'
  - eq: 'q = +3'
final: '\text{Fe}^{3+} \text{ i } \text{Cl}^-'
```

```callout
kind: uwaga
title: Uwaga na pułapkę w skróconych wzorach (np. MgO, CaS, FeS)!
text: 'Nie przenoś bezmyślnie indeksów dolnych na skos do góry! We wzorze $\text{MgO}$ oba indeksy wynoszą $1$, ale tlen **nie tworzy** jonu $\text{O}^-$ – jego prosty anion to zawsze $\text{O}^{2-}$! Skoro jeden anion daje $-2$, to jeden kation magnezu musi mieć $+2$. Zatem $\text{MgO}$ budują jony **$\text{Mg}^{2+}$ i $\text{O}^{2-}$**, a $\text{FeS}$ budują jony **$\text{Fe}^{2+}$ i $\text{S}^{2-}$**.'
```

## Ćwiczenia i zadania

```match
title: Połącz parę jonów z poprawnym wzorem związku jonowego
pairs:
  - { left: '$\text{K}^+$ i $\text{Br}^-$', right: '$\text{KBr}$' }
  - { left: '$\text{Ca}^{2+}$ i $\text{Cl}^-$', right: '$\text{CaCl}_2$' }
  - { left: '$\text{Na}^+$ i $\text{S}^{2-}$', right: '$\text{Na}_2\text{S}$' }
  - { left: '$\text{Al}^{3+}$ i $\text{O}^{2-}$', right: '$\text{Al}_2\text{O}_3$' }
  - { left: '$\text{Mg}^{2+}$ i $\text{O}^{2-}$', right: '$\text{MgO}$' }
  - { left: '$\text{Al}^{3+}$ i $\text{Cl}^-$', right: '$\text{AlCl}_3$' }
```

```order
task: Ułóż we właściwej kolejności kroki ustalania jonów budujących tlenek żelaza o wzorze Fe₂O₃
items:
  - 'Rozpoznaj pierwiastki we wzorze: metal żelazo (tworzy kation) oraz niemetal tlen (tworzy anion).'
  - 'Zapisz znany ładunek anionu tlenkowego: tlen tworzy anion O²⁻ (ładunek -2).'
  - 'Oblicz łączny ładunek ujemny wszystkich anionów we wzorze: 3 · (-2) = -6.'
  - 'Wyznacz łączny ładunek kationów potrzebny do wyzerowania bilansu: +6 dla dwóch kationów żelaza.'
  - 'Podziel +6 przez 2 kationy żelaza: każdy kation ma ładunek +3, więc związek budują jony Fe³⁺ i O²⁻.'
```

```reveal
title: 'Zadanie 1 – ułóż wzory z podanych jonów'
prompt: 'Zapisz wzory sumaryczne związków jonowych utworzonych z następujących par jonów: (a) $\text{Li}^+$ i $\text{O}^{2-}$, (b) $\text{Ba}^{2+}$ i $\text{F}^-$, (c) $\text{Fe}^{3+}$ i $\text{S}^{2-}$, (d) $\text{Cu}^{2+}$ i $\text{O}^{2-}$.'
hint: 'W każdym przykładzie sprawdź, czy suma plusów równa się sumie minusów. W podpunkcie (d) pamiętaj o skróceniu!'
idea: 'Związek jonowy jest obojętny: każdy plus musi mieć swój minus do pary, więc suma ładunków wynosi zero. Dobieramy najmniejsze liczby kationów i anionów, przy których plusów i minusów jest tyle samo – te liczby stają się indeksami.'
parts:
  - label: '(a) $\text{Li}^+$ i $\text{O}^{2-}$'
    steps:
      - eq: '2 \cdot (+1) + 1 \cdot (-2) = 0'
        op: 'Liczby jonów stają się indeksami'
        why: 'Anion $\text{O}^{2-}$ ma dwa minusy, a kation $\text{Li}^+$ tylko jeden plus – na jeden anion potrzeba dwóch kationów.'
    final: '\text{Li}_2\text{O}'
  - label: '(b) $\text{Ba}^{2+}$ i $\text{F}^-$'
    steps:
      - eq: '1 \cdot (+2) + 2 \cdot (-1) = 0'
        op: 'Liczby jonów stają się indeksami'
        why: 'Tym razem to kation ma dwa plusy, a anion jeden minus – na jeden kation potrzeba dwóch anionów.'
    final: '\text{BaF}_2'
  - label: '(c) $\text{Fe}^{3+}$ i $\text{S}^{2-}$'
    steps:
      - eq: '\text{NWW}(3, 2) = 6'
        op: 'Dobieramy $2$ kationy ($+6$) i $3$ aniony ($-6$)'
        why: 'Ładunki $+3$ i $-2$ nie dzielą się przez siebie. Najmniejsza liczba, którą złożymy i z trójek, i z dwójek, to $6$: dwa kationy po $+3$ i trzy aniony po $-2$.'
      - eq: '2 \cdot (+3) + 3 \cdot (-2) = 0'
    final: '\text{Fe}_2\text{S}_3'
  - label: '(d) $\text{Cu}^{2+}$ i $\text{O}^{2-}$'
    steps:
      - eq: '1 \cdot (+2) + 1 \cdot (-2) = 0'
        op: 'Najprostszy stosunek jonów $1 : 1$'
        why: 'Ładunki mają tę samą wielkość, więc jeden kation i jeden anion już się znoszą. Wzór podaje najprostszy stosunek jonów – dlatego nie $\text{Cu}_2\text{O}_2$.'
    final: '\text{CuO}'
```

```reveal
title: 'Zadanie 2 – jakie jony kryją się we wzorach?'
prompt: 'Wymień wzory kationów i anionów budujących związki jonowe o wzorach: (a) $\text{Na}_2\text{S}$, (b) $\text{MgBr}_2$, (c) $\text{AlF}_3$, (d) $\text{CaO}$.'
hint: 'Ustal znany ładunek jednego jonu z układu okresowego i sprawdź, czy bilans w całym wzorze daje zero.'
idea: 'Ładunek jednego jonu odczytujemy z układu okresowego (np. metal grupy 1 tworzy kation $1+$, niemetal grupy 17 – anion $1-$). Drugi ładunek dobieramy tak, żeby suma ładunków wszystkich jonów we wzorze wyszła zero.'
parts:
  - label: '(a) $\text{Na}_2\text{S}$'
    steps:
      - eq: '2 \cdot (+1) + 1 \cdot (-2) = 0'
        op: 'Odczytujemy jony'
        why: 'Sód (grupa 1) tworzy kation $\text{Na}^+$. Dwa takie kationy wnoszą $+2$, więc jeden anion siarki musi mieć $-2$.'
    final: '\text{Na}^+ \text{ i } \text{S}^{2-}'
  - label: '(b) $\text{MgBr}_2$'
    steps:
      - eq: '1 \cdot (+2) + 2 \cdot (-1) = 0'
        op: 'Odczytujemy jony'
        why: 'Brom (grupa 17) tworzy anion $\text{Br}^-$. Dwa takie aniony to $-2$, więc jeden kation magnezu ma $+2$.'
    final: '\text{Mg}^{2+} \text{ i } \text{Br}^-'
  - label: '(c) $\text{AlF}_3$'
    steps:
      - eq: '1 \cdot (+3) + 3 \cdot (-1) = 0'
        op: 'Odczytujemy jony'
        why: 'Fluor (grupa 17) tworzy anion $\text{F}^-$. Trzy takie aniony to $-3$, więc jeden kation glinu ma $+3$.'
    final: '\text{Al}^{3+} \text{ i } \text{F}^-'
  - label: '(d) $\text{CaO}$'
    steps:
      - eq: '1 \cdot (+2) + 1 \cdot (-2) = 0'
        op: 'Odczytujemy jony – uwaga na skrócony wzór'
        why: 'Oba indeksy to $1$, ale to nie znaczy ładunków $+1$ i $-1$: tlen tworzy zawsze anion $\text{O}^{2-}$ (nigdy $\text{O}^-$). Jeden $\text{O}^{2-}$ równoważy jeden kation wapnia o ładunku $+2$.'
    final: '\text{Ca}^{2+} \text{ i } \text{O}^{2-}'
```

```reveal
title: 'Zadanie 3 – dwa różne tlenki miedzi'
prompt: 'Miedź tworzy z tlenem dwa różne związki jonowe: czarny proszek o wzorze $\text{CuO}$ oraz ceglastoczerwony proszek o wzorze $\text{Cu}_2\text{O}$. Jakie jony budują pierwszy związek, a jakie drugi?'
hint: 'W obu tlenkach anionem jest ten sam jon tlenkowy $\text{O}^{2-}$.'
idea: 'Miedź może tworzyć różne kationy, więc ich ładunku nie odczytamy z układu okresowego. W obu tlenkach anionem jest $\text{O}^{2-}$, a ładunek kationu $q$ wyznaczamy z warunku, że suma ładunków wynosi zero.'
parts:
  - label: 'czarny tlenek $\text{CuO}$'
    steps:
      - eq: '1 \cdot q + 1 \cdot (-2) = 0'
        op: 'Dodajemy $2$ do obu stron'
        why: 'Dokładamy po obu stronach to samo – równość zostaje, a po lewej zostaje samo $q$.'
      - eq: 'q = +2'
    final: '\text{Cu}^{2+} \text{ i } \text{O}^{2-}'
  - label: 'ceglastoczerwony tlenek $\text{Cu}_2\text{O}$'
    steps:
      - eq: '2 \cdot q + 1 \cdot (-2) = 0'
        op: 'Dodajemy $2$ do obu stron'
      - eq: '2 \cdot q = +2'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Dwa jednakowe kationy miedzi dzielą ładunek $+2$ po równo.'
      - eq: 'q = +1'
    final: '\text{Cu}^{+} \text{ i } \text{O}^{2-}'
result: 'Ta sama miedź tworzy dwa różne kationy: $\text{Cu}^{2+}$ w czarnym $\text{CuO}$ i $\text{Cu}^+$ w ceglastoczerwonym $\text{Cu}_2\text{O}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się – wzory związków jonowych
questions:
  - question: 'Jaki jest poprawny wzór związku jonowego zbudowanego z kationów Mg²⁺ i anionów Cl⁻?'
    options:
      - text: 'MgCl₂'
        correct: true
      - text: 'Mg₂Cl'
        feedback: 'Policz bilans dla Mg₂Cl: dwa kationy Mg²⁺ to +4, a jeden Cl⁻ to -1 (razem +3, nie zero!).'
      - text: 'MgCl'
        feedback: 'Dla MgCl bilans wynosi (+2) + (-1) = +1. Brakuje jeszcze jednego anionu chlorkowego.'
    explanation: |
      Jeden kation $\text{Mg}^{2+}$ ($+2$) równoważą dokładnie dwa aniony $\text{Cl}^-$ (każdy o ładunku $-1$):

      $$
      1 \cdot (+2) + 2 \cdot (-1) = 0
      $$

      Poprawny wzór to **$\text{MgCl}_2$**.
  - question: 'Który wzór powstanie z połączenia kationów Ca²⁺ oraz anionów S²⁻?'
    options:
      - text: 'CaS'
        correct: true
      - text: 'Ca₂S₂'
        feedback: 'Wzór związku jonowego zapisujemy zawsze w najprostszym stosunku liczbowym jonów! 2 : 2 skracamy do 1 : 1.'
      - text: 'CaS₂'
        feedback: 'Dla CaS₂ bilans wyniósłby (+2) + 2 · (-2) = -2, związek nie byłby elektrycznie obojętny.'
    explanation: 'Ładunki +2 i -2 zerują się w stosunku 1 : 1, więc poprawny wzór to CaS.'
  - question: 'Jaki wzór ma tlenek glinu utworzony z jonów Al³⁺ i O²⁻?'
    options:
      - text: 'Al₂O₃'
        correct: true
      - text: 'Al₃O₂'
        feedback: 'Sprawdź bilans dla Al₃O₂: trzy kationy Al³⁺ dają +9, a dwa aniony O²⁻ dają -4 (razem +5, nie zero!). Indeksy zostały zamienione miejscami.'
      - text: 'AlO'
        feedback: 'Dla AlO bilans to (+3) + (-2) = +1 – ładunki się nie zerują.'
    explanation: |
      Najmniejsza wspólna wielokrotność liczb $3$ i $2$ wynosi $6$. Dobieramy $2$ kationy $\text{Al}^{3+}$ oraz $3$ aniony $\text{O}^{2-}$:

      $$
      2 \cdot (+3) = +6
      $$

      $$
      3 \cdot (-2) = -6
      $$

      $$
      (+6) + (-6) = 0
      $$

      Poprawny wzór tlenku glinu to **$\text{Al}_2\text{O}_3$**.
  - question: 'Jakie jony tworzą związek jonowy o wzorze K₂S?'
    options:
      - text: 'kationy K⁺ oraz aniony S²⁻'
        correct: true
      - text: 'kationy K²⁺ oraz aniony S⁻'
        feedback: 'Potas leży w grupie 1 i tworzy kationy K⁺, a siarka w siarczkach tworzy aniony S²⁻. Sprawdź bilans: 2 · (+1) + (-2) = 0.'
      - text: 'kationy S²⁺ oraz aniony K⁻'
        feedback: 'Metal (potas) oddaje elektrony i tworzy kation, a niemetal (siarka) przyjmuje elektrony i tworzy anion.'
    explanation: 'Dwa kationy potasu K⁺ (+2) równoważą jeden anion siarczkowy S²⁻ (-2).'
  - question: 'Jakie jony budują chlorek żelaza o wzorze FeCl₂?'
    options:
      - text: 'Fe²⁺ i Cl⁻'
        correct: true
      - text: 'Fe⁺ i Cl²⁻'
        feedback: 'Chlor leży w grupie 17 i tworzy wyłącznie proste aniony Cl⁻ (o ładunku -1), nigdy Cl²⁻.'
      - text: 'Fe³⁺ i Cl⁻'
        feedback: 'Gdyby kationem było Fe³⁺, potrzebowałby trzech anionów Cl⁻ (FeCl₃). Tu są tylko dwa aniony Cl⁻.'
    explanation: |
      Dwa aniony chlorkowe $\text{Cl}^-$ wnoszą łącznie ładunek:

      $$
      2 \cdot (-1) = -2
      $$

      Aby cały związek był elektrycznie obojętny, jeden kation żelaza musi mieć ładunek $+2$:

      $$
      (+2) + (-2) = 0
      $$

      Związek budują więc jony **$\text{Fe}^{2+}$** i **$\text{Cl}^-$**.
```

## Podsumowanie

- Każdy związek jonowy jest **elektrycznie obojętny** – suma ładunków dodatnich kationów musi dokładnie równoważyć sumę ładunków ujemnych anionów.
- We wzorze związku jonowego piszemy najpierw **kation**, potem **anion**, bez znaków $+$ i $-$ oraz bez indeksu $1$.
- Gdy ładunki kationu i anionu mają wspólny dzielnik (np. $\text{Ca}^{2+}$ i $\text{S}^{2-}$), zapisujemy zawsze **najprostszy stosunek jonów** ($\text{CaS}$, $\text{MgO}$, $\text{AlN}$).
- Odczytując jony z gotowego wzoru (np. $\text{FeCl}_3$, $\text{Al}_2\text{S}_3$, $\text{MgO}$), opieramy się na znanym ładunku jednego jonu i dopasowujemy drugi tak, aby łączny ładunek wynosił zero.
