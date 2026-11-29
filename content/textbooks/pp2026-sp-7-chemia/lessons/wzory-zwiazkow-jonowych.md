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

Przyjrzyj się uważnie dwóm ostatnim wierszom – kryją najważniejsze wskazówki:
- W przypadku **$\text{Al}^{3+}$ i $\text{O}^{2-}$** szukamy najmniejszej wspólnej wielokrotności dla $3$ i $2$, czyli **$6$**. Aby uzbierać $+6$, potrzebujemy $2$ kationów $\text{Al}^{3+}$. Aby uzbierać $-6$, potrzebujemy $3$ anionów $\text{O}^{2-}$. Stąd wzór **$\text{Al}_2\text{O}_3$**.
- W przypadku **$\text{Ca}^{2+}$ i $\text{S}^{2-}$** jeden kation ($+2$) i jeden anion ($-2$) zerują się od razu! Dlatego **nie piszemy $\text{Ca}_2\text{S}_2$**, lecz skracamy do najprostszego stosunku $1 : 1$ i otrzymujemy **$\text{CaS}$**. Tak samo z $\text{Mg}^{2+}$ i $\text{O}^{2-}$ powstaje **$\text{MgO}$**, a z $\text{Al}^{3+}$ i $\text{N}^{3-}$ powstaje **$\text{AlN}$**.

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

Zobacz cztery przykłady krok po kroku:

1. **$\text{KBr}$ (bromek potasu):** Pierwszy pierwiastek to potas (grupa 1 $\to \text{K}^+$), drugi to brom (grupa 17 $\to \text{Br}^-$). Bilans: $(+1) + (-1) = 0$. Związek budują jony **$\text{K}^+$ i $\text{Br}^-$**.
2. **$\text{CaCl}_2$ (chlorek wapnia):** Chlor tworzy anion $\text{Cl}^-$. We wzorze są $2$ takie aniony, więc wnoszą łącznie ładunek $2 \cdot (-1) = -2$. Jeden kation wapnia musi go w całości zrównoważyć, czyli ma ładunek $+2$. Jony to **$\text{Ca}^{2+}$ i $\text{Cl}^-$**.
3. **$\text{Al}_2\text{S}_3$ (siarczek glinu):** Siarka w siarczkach tworzy anion $\text{S}^{2-}$. Mamy $3$ aniony siarczkowe, czyli łącznie $3 \cdot (-2) = -6$. Ładunek $+6$ rozkłada się równo na $2$ kationy glinu ($+6 : 2 = +3$). Jony to **$\text{Al}^{3+}$ i $\text{S}^{2-}$**.
4. **$\text{FeCl}_3$ (chlorek żelaza(III)):** Żelazo potrafi tworzyć różne kationy ($\text{Fe}^{2+}$ albo $\text{Fe}^{3+}$), ale chlor ma zawsze anion $\text{Cl}^-$. Skoro są $3$ aniony $\text{Cl}^-$ (łącznie $-3$), to jeden kation żelaza musi mieć ładunek $+3$. Jony to **$\text{Fe}^{3+}$ i $\text{Cl}^-$**.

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
title: Zadanie 1 – ułóż wzory z podanych jonów
prompt: 'Zapisz wzory sumaryczne związków jonowych utworzonych z następujących par jonów: (a) $\text{Li}^+$ i $\text{O}^{2-}$, (b) $\text{Ba}^{2+}$ i $\text{F}^-$, (c) $\text{Fe}^{3+}$ i $\text{S}^{2-}$, (d) $\text{Cu}^{2+}$ i $\text{O}^{2-}$.'
hint: 'W każdym przykładzie sprawdź, czy suma plusów równa się sumie minusów. W podpunkcie (d) pamiętaj o skróceniu!'
answer: '**(a)** $2 \cdot (+1) + 1 \cdot (-2) = 0 \to \text{Li}_2\text{O}$. **(b)** $1 \cdot (+2) + 2 \cdot (-1) = 0 \to \text{BaF}_2$. **(c)** NWW($3, 2$) = $6$, więc $2 \cdot (+3) + 3 \cdot (-2) = 0 \to \text{Fe}_2\text{S}_3$. **(d)** $1 \cdot (+2) + 1 \cdot (-2) = 0 \to \text{CuO}$ (nie $\text{Cu}_2\text{O}_2$!).'
```

```reveal
title: Zadanie 2 – jakie jony kryją się we wzorach?
prompt: 'Wymień wzory kationów i anionów budujących związki jonowe o wzorach: (a) $\text{Na}_2\text{S}$, (b) $\text{MgBr}_2$, (c) $\text{AlF}_3$, (d) $\text{CaO}$.'
hint: 'Ustal znany ładunek jednego jonu z układu okresowego i sprawdź, czy bilans w całym wzorze daje zero.'
answer: '**(a)** $\text{Na}_2\text{S}$: kationy $\text{Na}^+$ i aniony $\text{S}^{2-}$. **(b)** $\text{MgBr}_2$: kationy $\text{Mg}^{2+}$ i aniony $\text{Br}^-$. **(c)** $\text{AlF}_3$: kationy $\text{Al}^{3+}$ i aniony $\text{F}^-$. **(d)** $\text{CaO}$: kationy $\text{Ca}^{2+}$ i aniony $\text{O}^{2-}$ (uwaga na skrócony wzór!).'
```

```reveal
title: Zadanie 3 – dwa różne tlenki miedzi
prompt: 'Miedź tworzy z tlenem dwa różne związki jonowe: czarny proszek o wzorze $\text{CuO}$ oraz ceglastoczerwony proszek o wzorze $\text{Cu}_2\text{O}$. Jakie jony budują pierwszy związek, a jakie drugi?'
hint: 'W obu tlenkach anionem jest ten sam jon tlenkowy $\text{O}^{2-}$.'
answer: 'W **$\text{CuO}$** jeden anion $\text{O}^{2-}$ ($-2$) równoważony jest przez jeden kation miedzi, więc musi to być **$\text{Cu}^{2+}$** (jony: $\text{Cu}^{2+}$ i $\text{O}^{2-}$). W **$\text{Cu}_2\text{O}$** ładunek $-2$ jednego anionu $\text{O}^{2-}$ rozkłada się na dwa kationy miedzi, więc każdy z nich ma ładunek $+1$: to **$\text{Cu}^+$** (jony: $\text{Cu}^+$ i $\text{O}^{2-}$).'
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
    explanation: 'Jeden kation Mg²⁺ (+2) równoważą dokładnie dwa aniony Cl⁻ (2 · (-1) = -2), stąd MgCl₂.'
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
        feedback: 'Sprawdź bilans dla Al₃O₂: 3 · (+3) + 2 · (-2) = +9 - 4 = +5! Indeksy zostały zamienione miejscami.'
      - text: 'AlO'
        feedback: 'Dla AlO bilans to (+3) + (-2) = +1 – ładunki się nie zerują.'
    explanation: 'Dwa kationy Al³⁺ dają +6, a trzy aniony O²⁻ dają -6. Razem +6 + (-6) = 0, czyli Al₂O₃.'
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
    explanation: 'Dwa aniony chlorkowe Cl⁻ wnoszą łącznie -2, więc jeden kation żelaza musi mieć ładunek +2 (Fe²⁺).'
```

## Podsumowanie

- Każdy związek jonowy jest **elektrycznie obojętny** – suma ładunków dodatnich kationów musi dokładnie równoważyć sumę ładunków ujemnych anionów.
- We wzorze związku jonowego piszemy najpierw **kation**, potem **anion**, bez znaków $+$ i $-$ oraz bez indeksu $1$.
- Gdy ładunki kationu i anionu mają wspólny dzielnik (np. $\text{Ca}^{2+}$ i $\text{S}^{2-}$), zapisujemy zawsze **najprostszy stosunek jonów** ($\text{CaS}$, $\text{MgO}$, $\text{AlN}$).
- Odczytując jony z gotowego wzoru (np. $\text{FeCl}_3$, $\text{Al}_2\text{S}_3$, $\text{MgO}$), opieramy się na znanym ładunku jednego jonu i dopasowujemy drugi tak, aby łączny ładunek wynosił zero.
