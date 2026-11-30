---
title: "Wzory związków jonowych: układanka ładunków"
requirements: ["3.10"]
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
title: 'Układanie wzoru z jonów Al³⁺ i O²⁻'
intro: 'Kation glinu wnosi ładunek $+3$, a anion tlenkowy $-2$. Szukamy najmniejszej liczby ładunków, przy której plusy i minusy dadzą remis.'
steps:
  - label: 'Krok 1 – Wspólna wielokrotność wartości ładunków'
    eq: '\text{NWW}(3, 2) = 6'
    op: 'Dobieramy liczbę kationów $\text{Al}^{3+}$ na $+6$'
    why: 'Aby uzbierać łączny ładunek $+6$ z kationów po $+3$, dzielimy $6 : 3 = 2$.'
  - label: 'Krok 2 – Ładunek kationów i anionów'
    eq: '2 \cdot (+3) = +6'
    op: 'Dobieramy liczbę anionów $\text{O}^{2-}$ na $-6$'
    why: 'Aby zrównoważyć $+6$ anionami po $-2$, potrzebujemy $6 : 2 = 3$ anionów.'
  - eq: '3 \cdot (-2) = -6'
    op: 'Sprawdzamy bilans całego związku'
    why: 'Suma ładunków kationów i anionów w związku jonowym musi wynosić dokładnie $0$.'
  - label: 'Krok 3 – Bilans ładunków'
    eq: '(+6) + (-6) = 0'
result: 'Potrzebujemy $2$ kationów $\text{Al}^{3+}$ i $3$ anionów $\text{O}^{2-}$ – otrzymujemy wzór **$\text{Al}_2\text{O}_3$**.'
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
title: 'Odczytywanie jonów z CaCl₂ (chlorek wapnia)'
intro: 'Chlor leży w grupie 17, więc zawsze tworzy anion $\text{Cl}^-$. Wyznaczamy ładunek $q$ jednego kationu wapnia.'
steps:
  - label: 'Krok 1 – Łączny ładunek anionów'
    text: 'We wzorze $\text{CaCl}_2$ są $2$ aniony $\text{Cl}^-$:'
    eq: '2 \cdot (-1) = -2'
    op: 'Zapisujemy warunek elektrycznej obojętności dla całego wzoru'
    why: 'Jeden kation wapnia musi w całości zrównoważyć ładunek $-2$ wniesiony przez aniony.'
  - label: 'Krok 2 – Wyznaczenie ładunku kationu wapnia'
    eq: 'q + (-2) = 0'
    op: 'Dodajemy $2$ do obu stron równania'
    why: 'Dzięki temu zostawiamy sam szukany ładunek $q$ po lewej stronie.'
  - eq: 'q = +2'
result: 'Chlorek wapnia $\text{CaCl}_2$ budują jony **$\text{Ca}^{2+}$** i **$\text{Cl}^-$**.'
```

```derivation
title: 'Odczytywanie jonów z Al₂S₃ (siarczek glinu)'
intro: 'Siarka w siarczkach tworzy anion $\text{S}^{2-}$. We wzorze $\text{Al}_2\text{S}_3$ mamy $2$ kationy glinu o ładunku $q$ oraz $3$ aniony siarczkowe.'
steps:
  - label: 'Krok 1 – Łączny ładunek anionów'
    text: 'Trzy aniony $\text{S}^{2-}$ wnoszą łącznie ładunek:'
    eq: '3 \cdot (-2) = -6'
    op: 'Wyznaczamy łączny ładunek dodatni potrzebny dla $2$ kationów glinu'
    why: 'Aby suma wyniosła $0$, dwa kationy glinu muszą razem wnieść ładunek $+6$.'
  - label: 'Krok 2 – Łączny ładunek dwóch kationów'
    eq: '2 \cdot q = +6'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Ładunek $+6$ rozkłada się równo na oba kationy glinu.'
  - eq: 'q = +3'
result: 'Siarczek glinu $\text{Al}_2\text{S}_3$ budują jony **$\text{Al}^{3+}$** i **$\text{S}^{2-}$**.'
```

```derivation
title: 'Odczytywanie jonów z FeCl₃ (chlorek żelaza(III))'
intro: 'Żelazo potrafi tworzyć różne kationy ($\text{Fe}^{2+}$ albo $\text{Fe}^{3+}$), więc zaczynamy od pewnego anionu $\text{Cl}^-$.'
steps:
  - label: 'Krok 1 – Łączny ładunek trzech anionów chlorkowych'
    eq: '3 \cdot (-1) = -3'
    op: 'Zapisujemy bilans z jednym kationem żelaza o ładunku $q$'
    why: 'Jedyny kation żelaza we wzorze musi zrównoważyć cały ładunek $-3$.'
  - label: 'Krok 2 – Wyznaczenie ładunku kationu żelaza'
    eq: 'q + (-3) = 0'
    op: 'Dodajemy $3$ do obu stron równania'
    why: 'Wyznaczamy dokładnie, który kation żelaza znajduje się w tym związku.'
  - eq: 'q = +3'
result: 'Chlorek żelaza(III) $\text{FeCl}_3$ budują jony **$\text{Fe}^{3+}$** i **$\text{Cl}^-$**.'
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
steps:
  - label: '(a) Kation $\text{Li}^+$ i anion $\text{O}^{2-}$'
    text: 'Jeden anion $\text{O}^{2-}$ ($-2$) równoważą dwa kationy $\text{Li}^+$:'
    eq: '2 \cdot (+1) + 1 \cdot (-2) = 0'
    note: 'Otrzymujemy wzór **$\text{Li}_2\text{O}$**.'
    op: 'Przechodzimy do pary $\text{Ba}^{2+}$ i $\text{F}^-$'
    why: 'Tym razem kation ma ładunek $+2$, więc potrzebujemy dwóch anionów po $-1$.'
  - label: '(b) Kation $\text{Ba}^{2+}$ i anion $\text{F}^-$'
    text: 'Jeden kation $\text{Ba}^{2+}$ ($+2$) równoważą dwa aniony $\text{F}^-$:'
    eq: '1 \cdot (+2) + 2 \cdot (-1) = 0'
    note: 'Otrzymujemy wzór **$\text{BaF}_2$**.'
    op: 'Dla pary $\text{Fe}^{3+}$ i $\text{S}^{2-}$ szukamy wspólnej wielokrotności $3$ i $2$'
    why: 'Ładunki $+3$ i $-2$ nie dzielą się przez siebie, więc najprostszy remis daje wspólna wielokrotność $6$.'
  - label: '(c) Kation $\text{Fe}^{3+}$ i anion $\text{S}^{2-}$ – wspólna wielokrotność'
    eq: '\text{NWW}(3, 2) = 6'
    op: 'Dobieramy $2$ kationy ($+6$) i $3$ aniony ($-6$)'
    why: 'Dwa kationy $\text{Fe}^{3+}$ dają razem $+6$, a trzy aniony $\text{S}^{2-}$ dają $-6$.'
  - eq: '2 \cdot (+3) + 3 \cdot (-2) = 0'
    note: 'Otrzymujemy wzór **$\text{Fe}_2\text{S}_3$**.'
    op: 'Sprawdzamy parę $\text{Cu}^{2+}$ i $\text{O}^{2-}$ (pamiętaj o skracaniu!)'
    why: 'Ładunki $+2$ i $-2$ mają tę samą wartość bezwzględną, więc zerują się już w stosunku $1 : 1$.'
  - label: '(d) Kation $\text{Cu}^{2+}$ i anion $\text{O}^{2-}$'
    eq: '1 \cdot (+2) + 1 \cdot (-2) = 0'
    note: 'Zapisujemy najprostszy stosunek jonów: **$\text{CuO}$** (nie $\text{Cu}_2\text{O}_2$!).'
result: '**(a)** $\text{Li}_2\text{O}$, **(b)** $\text{BaF}_2$, **(c)** $\text{Fe}_2\text{S}_3$, **(d)** $\text{CuO}$.'
```

```reveal
title: 'Zadanie 2 – jakie jony kryją się we wzorach?'
prompt: 'Wymień wzory kationów i anionów budujących związki jonowe o wzorach: (a) $\text{Na}_2\text{S}$, (b) $\text{MgBr}_2$, (c) $\text{AlF}_3$, (d) $\text{CaO}$.'
hint: 'Ustal znany ładunek jednego jonu z układu okresowego i sprawdź, czy bilans w całym wzorze daje zero.'
steps:
  - label: '(a) $\text{Na}_2\text{S}$'
    text: 'Sód (grupa 1) tworzy kation $\text{Na}^+$. Dwa takie kationy wnoszą $+2$, więc jeden anion siarczkowy musi mieć ładunek $-2$:'
    eq: '2 \cdot (+1) + 1 \cdot (-2) = 0'
    note: 'Jony: **$\text{Na}^+$** i **$\text{S}^{2-}$**.'
    op: 'Sprawdzamy podpunkt (b) $\text{MgBr}_2$'
    why: 'Brom (grupa 17) tworzy anion $\text{Br}^-$, a we wzorze są dwa takie aniony.'
  - label: '(b) $\text{MgBr}_2$'
    text: 'Dwa aniony $\text{Br}^-$ wnoszą łącznie $-2$, więc jeden kation magnezu ma ładunek $+2$:'
    eq: '1 \cdot (+2) + 2 \cdot (-1) = 0'
    note: 'Jony: **$\text{Mg}^{2+}$** i **$\text{Br}^-$**.'
    op: 'Sprawdzamy podpunkt (c) $\text{AlF}_3$'
    why: 'Fluor (grupa 17) tworzy anion $\text{F}^-$; trzy takie aniony dają łącznie $-3$.'
  - label: '(c) $\text{AlF}_3$'
    text: 'Trzy aniony $\text{F}^-$ wnoszą $-3$, więc jeden kation glinu ma ładunek $+3$:'
    eq: '1 \cdot (+3) + 3 \cdot (-1) = 0'
    note: 'Jony: **$\text{Al}^{3+}$** i **$\text{F}^-$**.'
    op: 'Sprawdzamy skrócony wzór (d) $\text{CaO}$'
    why: 'Oba indeksy to $1$, ale tlen zawsze tworzy anion $\text{O}^{2-}$ (nigdy $\text{O}^-$!).'
  - label: '(d) $\text{CaO}$'
    text: 'Jeden anion $\text{O}^{2-}$ wnosi $-2$, więc jeden kation wapnia musi mieć ładunek $+2$:'
    eq: '1 \cdot (+2) + 1 \cdot (-2) = 0'
    note: 'Jony: **$\text{Ca}^{2+}$** i **$\text{O}^{2-}$** (uwaga na skrócony wzór!).'
result: '**(a)** $\text{Na}^+$ i $\text{S}^{2-}$, **(b)** $\text{Mg}^{2+}$ i $\text{Br}^-$, **(c)** $\text{Al}^{3+}$ i $\text{F}^-$, **(d)** $\text{Ca}^{2+}$ i $\text{O}^{2-}$.'
```

```reveal
title: 'Zadanie 3 – dwa różne tlenki miedzi'
prompt: 'Miedź tworzy z tlenem dwa różne związki jonowe: czarny proszek o wzorze $\text{CuO}$ oraz ceglastoczerwony proszek o wzorze $\text{Cu}_2\text{O}$. Jakie jony budują pierwszy związek, a jakie drugi?'
hint: 'W obu tlenkach anionem jest ten sam jon tlenkowy $\text{O}^{2-}$.'
steps:
  - label: 'Związek 1 – czarny tlenek $\text{CuO}$'
    text: 'Jeden anion tlenkowy $\text{O}^{2-}$ ($-2$) równoważy jeden kation miedzi o nieznanym ładunku $q$:'
    eq: '1 \cdot q + 1 \cdot (-2) = 0'
    op: 'Dodajemy $2$ do obu stron równania'
    why: 'Wyznaczamy ładunek jednego kationu miedzi w czarnym tlenku.'
  - eq: 'q = +2'
    note: 'Związek $\text{CuO}$ budują jony **$\text{Cu}^{2+}$** i **$\text{O}^{2-}$**.'
    op: 'Układamy bilans dla ceglastoczerwonego tlenku $\text{Cu}_2\text{O}$'
    why: 'Anion to nadal $\text{O}^{2-}$ ($-2$), ale równoważą go dwa jednakowe kationy miedzi.'
  - label: 'Związek 2 – ceglastoczerwony tlenek $\text{Cu}_2\text{O}$'
    eq: '2 \cdot q + 1 \cdot (-2) = 0'
    op: 'Dodajemy $2$ do obu stron równania'
    why: 'Dwa kationy miedzi muszą łącznie wnieść ładunek $+2$.'
  - eq: '2 \cdot q = +2'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Ładunek $+2$ dzieli się po równo na dwa kationy miedzi.'
  - eq: 'q = +1'
    note: 'Związek $\text{Cu}_2\text{O}$ budują jony **$\text{Cu}^+$** i **$\text{O}^{2-}$**.'
result: 'Czarny tlenek $\text{CuO}$ budują jony **$\text{Cu}^{2+}$ i $\text{O}^{2-}$**, a ceglastoczerwony $\text{Cu}_2\text{O}$ budują jony **$\text{Cu}^+$ i $\text{O}^{2-}$**.'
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
