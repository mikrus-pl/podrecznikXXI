---
title: 'Kondensator płaski: pojemność, pole, energia i wpływ dielektryka'
requirements: ["VII.10", "VII.11", "VII.12.b"]
minutes: 50
status: recenzja
goals:
  - zdefiniujesz pojemność elektryczną kondensatora i wyznaczysz pojemność oraz natężenie pola w kondensatorze płaskim z dielektrykiem,
  - wyprowadzisz trzy postacie wzoru na energię zgromadzoną w kondensatorze jako pole pod wykresem zależności napięcia od ładunku,
  - bezbłędnie rozróżnisz zmiany pojemności, ładunku, napięcia, pola i energii dla kondensatora odłączonego od źródła (Q = const) oraz podłączonego do źródła (U = const),
  - obliczysz pojemność zastępczą połączeń równoległych i szeregowych oraz zaplanujesz bezpieczne doświadczenie ładowania i rozładowania kondensatora.
keywords: [kondensator płaski, pojemność elektryczna, farad, energia kondensatora, dielektryk w kondensatorze, kondensator odłączony i podłączony, połączenie równoległe, połączenie szeregowe, lampa błyskowa]
---

## Jak mała bateria zasila błysk o mocy osiemnastu kilowatów?

Zwykła bateria w aparacie fotograficznym albo w przenośnym defibrylatorze ratującym życie nie jest w stanie w jednej chwili oddać prądu o ogromnej mocy – jej reakcje chemiczne zachodzą zbyt wolno. Mimo to lampa błyskowa rozświetla cały pokój w ciągu tysięcznej części sekundy mocą kilkunastu kilowatów, a defibrylator w kilka milisekund dostarcza impuls zdolny przywrócić prawidłowy rytm serca.

Jak to możliwe? Między baterią a lampą pracuje **kondensator** – błyskawiczny magazyn energii pola elektrycznego. Bateria ładuje go spokojnie przez kilka sekund, a następnie kondensator uwalnia całą zgromadzoną energię w ułamku sekundy! W tej lekcji poznasz dokładny opis matematyczny kondensatora płaskiego, jego energii oraz jeden z najważniejszych schematów maturalnych: różnicę między zmianą geometrii lub dielektryka przy **stałym ładunku** a przy **stałym napięciu**.

```recap
title: Zanim zaczniesz – przypomnij sobie budowę kondensatora, związek U = E · d i dielektryki
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko odświeżyć wcześniejsze pojęcia przed wyprowadzeniami.
tabs:
  - label: Kondensator – podstawy
    text: 'Kondensator tworzą dwie przewodzące okładki rozdzielone izolatorem. Podczas ładowania źródło przenosi elektrony z jednej okładki na drugą, nadając im równe co do wartości, przeciwne ładunki $+Q$ i $-Q$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/kondensator-i-energia
    linkLabel: Otwórz lekcję podstawową o kondensatorze
  - label: Napięcie i pole jednorodne
    text: 'W jednorodnym polu elektrycznym między dwiema równoległymi okładkami odległymi o $d$ napięcie i natężenie wiąże zależność $U = E \cdot d$, czyli $E = \frac{U}{d}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o potencjale i napięciu
  - label: Polaryzacja dielektryków
    text: 'Wprowadzenie jednorodnego dielektryka o względnej przenikalności elektrycznej $\varepsilon_r$ osłabia pole elektryczne pochodzące od stałych ładunków dokładnie $\varepsilon_r$ razy: $E = \frac{E_0}{\varepsilon_r}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/przewodniki-dielektryki-i-ruch-ladunkow-w-polu
    linkLabel: Otwórz lekcję o przewodnikach i dielektrykach
```

## Pojemność elektryczna i kondensator płaski

Gdy ładujemy kondensator, przenosząc coraz większy ładunek $Q$ z jednej okładki na drugą, rośnie pole elektryczne między okładkami, a razem z nim – wprost proporcjonalnie – napięcie $U$ między okładkami. Iloraz ładunku zgromadzonego na dodatniej okładce ($Q$) i napięcia między okładkami ($U$) jest dla danego kondensatora **stałą liczbą** – nazywamy ją **pojemnością elektryczną $C$**.

```callout
kind: definicja
title: Pojemność elektryczna i kondensator płaski
text: |
  1. **Pojemność elektryczna $C$** kondensatora to stosunek wartości ładunku $Q$ zgromadzonego na jednej okładce do napięcia $U$ między okładkami:

     $$
     C = \frac{Q}{U} \qquad \left[\text{F} = \frac{\text{C}}{\text{V}}\right]
     $$

     Jednostką pojemności w układzie SI jest **farad** ($1\ \text{F}$). Ponieważ farad jest ogromną jednostką, w elektronice używamy niemal zawsze jego podwielokrotności: mikrofaradów ($1\ \mu\text{F} = 10^{-6}\ \text{F}$), nanofaradów ($1\ \text{nF} = 10^{-9}\ \text{F}$) oraz pikofaradów ($1\ \text{pF} = 10^{-12}\ \text{F}$).
  2. **Pojemność kondensatora płaskiego** (dwie równoległe okładki o polu powierzchni $S$, oddalone o $d \ll \sqrt{S}$, wypełnione jednorodnym dielektrykiem o względnej przenikalności $\varepsilon_r$; pomijamy efekty brzegowe):

     $$
     C = \varepsilon_0 \varepsilon_r \frac{S}{d}, \qquad \varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \frac{\text{F}}{\text{m}}
     $$

  3. **Natężenie jednorodnego pola elektrycznego** wewnątrz kondensatora płaskiego (z połączenia $E = \frac{U}{d}$, $U = \frac{Q}{C}$ i $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$):

     $$
     E = \frac{U}{d} = \frac{Q}{C d} = \frac{Q}{\varepsilon_0 \varepsilon_r S}
     $$
```

```callout
kind: uwaga
title: 'Najczęstsza pułapka pojęciowa: pojemność C NIE zależy od Q ani od U!'
text: |
  Choć definicja brzmi $C = \frac{Q}{U}$, to podwojenie napięcia $U$ **nie** zmniejsza pojemności kondensatora dwa razy – podwaja natomiast zgromadzony na nim ładunek $Q$, tak że iloraz $\frac{Q}{U}$ pozostaje stały! Pojemność zależy **wyłącznie od budowy kondensatora**: powierzchni okładek $S$, ich odstępu $d$ oraz dielektryka $\varepsilon_r$ – dokładnie tak samo jak pojemność butelki zależy od jej kształtu, a nie od tego, ile wody do niej wlejemy.
```

Prześledź na żywo proces ładowania, rozładowania oraz zmianę geometrii okładek w interaktywnej scenie z kondensatorem.

```scene
experiment: 'Odłącz źródło przed zmianą odstępu. Powtórz ze źródłem. Kiedy przepływ ładunku może skompensować zmianę pojemności?'
model: fizyka/kondensator
title: Ładowanie i rozładowanie kondensatora
caption: 'Niebieskie kropki to swobodne elektrony w przewodach – ruszają się tylko wtedy, gdy płynie prąd. Okładki narysowano jako płaskie płytki; w prawdziwym kondensatorze są zwinięte w rulon. Ruch jest bardzo zwolniony.'
height: 470
controls:
  - id: obwod
    label: Obwód
    type: choice
    options: [{ value: ladowanie, label: ładowanie (bateria) }, { value: odlaczony, label: odłączony }, { value: rozladowanie, label: rozładowanie (żarówka) }]
  - { id: napiecie, label: Napięcie baterii, type: slider, min: 1.5, max: 12, step: 0.5, value: 9, unit: V }
  - { id: powierzchnia, label: Powierzchnia okładek, type: slider, min: 1, max: 3, step: 0.5, value: 1, unit: "×" }
  - { id: odstep, label: Odstęp okładek, type: slider, min: 1, max: 3, step: 0.5, value: 1, unit: "×" }
steps:
  - title: Dwie obojętne okładki
    text: 'Każda okładka ma tyle samo elektronów, ile protonów, więc jest obojętna. Między okładkami nie ma pola, a napięcie wynosi 0 V.'
    focus: okladki
    state: { obwod: odlaczony, poczatek: pusty, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Bateria przepycha elektrony
    text: 'Zamykamy obwód z baterią. Biegun dodatni wciąga elektrony z lewej okładki, a biegun ujemny wpycha elektrony na prawą. Lewa okładka zostaje z ładunkiem $+Q$, prawa ma $-Q$. Przez izolator między okładkami nie przechodzi żaden elektron.'
    focus: elektrony
    state: { obwod: ladowanie, poczatek: pusty, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Prąd sam ustaje
    text: 'Im więcej ładunku na okładkach, tym większe napięcie między nimi. Gdy dorówna napięciu baterii (9 V), bateria nie ma już „siły”, żeby przepchnąć kolejne elektrony. Prąd ustaje.'
    focus: napiecie
    state: { obwod: ladowanie, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Pole między okładkami
    text: 'Odłączamy baterię. Ładunek nie ma którędy odpłynąć, więc zostaje na okładkach. Między nimi jest pole elektryczne – prawie jednorodne. Każda linia pola zaczyna się na jednym „+” i kończy na jednym „−”.'
    focus: pole
    state: { obwod: odlaczony, poczatek: pelny, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Większe okładki – więcej ładunku
    text: 'Te same 9 V, ale okładki dwa razy większe. Ładunek jest dwa razy większy, choć napięcie się nie zmieniło. Taki kondensator ma większą **pojemność**.'
    focus: okladki
    state: { obwod: ladowanie, poczatek: pelny, napiecie: 9, powierzchnia: 2, odstep: 1 }
  - title: Rozładowanie przez żarówkę
    text: 'Łączymy okładki przez żarówkę. Elektrony wracają z prawej okładki na lewą, a żarówka błyska. Napięcie spada, prąd słabnie i po chwili zanika. Energia z kondensatora (limonkowy pasek) przeszła do żarówki (żółty pasek).'
    focus: zarowka
    state: { obwod: rozladowanie, poczatek: pelny, napiecie: 9, powierzchnia: 1, odstep: 1 }
  - title: Twoja kolej
    text: 'Bateria jest podłączona. Powoli zwiększaj odstęp okładek. Co dzieje się z ładunkiem, a co z napięciem? Dokąd płyną elektrony?'
    state: { obwod: ladowanie, poczatek: pelny, napiecie: 9, powierzchnia: 1, odstep: 1 }
parts:
  - id: okladki
    name: Okładki
    text: 'Dwa przewodniki ustawione naprzeciw siebie. Po naładowaniu mają ładunki o jednakowej wartości i przeciwnych znakach: $+Q$ i $-Q$.'
  - id: izolator
    name: Izolator
    text: 'Powietrze albo cienka warstwa tworzywa między okładkami. Nie przepuszcza elektronów – dlatego ładunek zostaje na okładkach.'
  - id: pole
    name: Pole elektryczne
    text: 'Między okładkami pole jest prawie jednorodne. W nim mieści się energia naładowanego kondensatora.'
  - id: napiecie
    name: Napięcie między okładkami
    text: 'Rośnie razem z ładunkiem. Ładowanie kończy się, gdy dorówna napięciu baterii.'
  - id: bateria
    name: Bateria
    text: 'Przepycha elektrony z jednej okładki na drugą. Sama nie „wkłada” do kondensatora nowego ładunku – tylko go przenosi.'
  - id: elektrony
    name: Elektrony w przewodach
    text: 'Swobodne elektrony są w przewodach zawsze. Ruszają się tylko wtedy, gdy płynie prąd.'
  - id: wylacznik
    name: Wyłączniki
    text: 'Górny łączy kondensator z baterią (ładowanie), dolny – z żarówką (rozładowanie). Kliknij, żeby przełączyć.'
  - id: zarowka
    name: Żarówka
    text: 'Podczas rozładowania płynie przez nią prąd. Energia pola zamienia się w światło i ciepło.'
  - id: energia
    name: Paski energii
    text: 'Ile energii jest w kondensatorze i ile oddał żarówce. Ich suma się nie zmienia.'
```

## Energia pola elektrycznego w kondensatorze – skąd bierze się czynnik 1/2?

Gdy przenosimy ładunek $Q$ przez **stałe** napięcie $U$, praca wynosi $W = Q U$. Dlaczego zatem energia zgromadzona w kondensatorze naładowanym ładunkiem $Q$ do napięcia $U$ wynosi **połowę** tego iloczynu: $E_c = \frac{1}{2} Q U$, a nie $Q U$?

Powód jest zupełnie prosty i krystaliczny: **podczas ładowania kondensatora napięcie między okładkami nie jest stałe!**
- Pierwsza porcja ładunku $\Delta q$ przechodzi między obojętnymi okładkami przy napięciu $u = 0\ \text{V}$ – nie wymaga prawie żadnej pracy.
- W miarę gromadzenia ładunku $q$ na okładkach napięcie między nimi rośnie **liniowo**: $u(q) = \frac{q}{C}$.
- Dopiero ostatnia porcja ładunku $\Delta q$ jest przenoszona przeciwko pełnemu końcowemu napięciu $U = \frac{Q}{C}$.

```recap
title: Praca siły zmiennej jako pole pod wykresem (analogia do sprężyny)
prompt: Otwórz kartę, jeśli chcesz przypomnieć sobie, dlaczego wykres zależności liniowej daje w pracy pole trójkąta z czynnikiem 1/2.
tabs:
  - label: Praca i pole pod wykresem
    text: 'Gdy siła (lub napięcie) rośnie liniowo od zera do wartości maksymalnej, całkowita praca jest równa polu trójkąta prostokątnego pod wykresem: połowie iloczynu podstawy i wysokości (dokładnie jak energia sprężyny $E_s = \frac{1}{2} k x^2$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy i polu pod wykresem
```

Każda mała porcja ładunku $\Delta q$ przeniesiona przy chwilowym napięciu $u$ wymaga pracy $\Delta W = u \cdot \Delta q$ – czyli pola cienkiego paska pod wykresem $u(q) = \frac{q}{C}$. Całkowita praca (równa zmagazynowanej energii pola elektrycznego $E_c$) to **pole trójkąta** o podstawie $Q$ i wysokości $U$:

$$
E_c = \frac{1}{2} Q U
$$

Podstawiając $Q = C U$ albo $U = \frac{Q}{C}$, otrzymujemy trzy równoważne, niezwykle wygodne postacie wzoru na energię kondensatora:

$$
E_c = \frac{1}{2} Q U = \frac{1}{2} C U^2 = \frac{Q^2}{2 C}
$$

(Zwróć uwagę na bilans energetyczny ładowania: podczas ładowania początkowo nienaładowanego kondensatora ze źródła o stałej sile elektromotorycznej równej końcowemu napięciu $U$ źródło wykonuje pracę $W_{\text{źr}} = Q U$, z czego dokładnie połowa ($\frac{1}{2} Q U$) gromadzi się w polu elektrycznym kondensatora, a druga połowa wydziela się w postaci ciepła w przewodach i oporze wewnętrznym źródła!)

```recap
title: Przedrostki SI i zamiana jednostek pola powierzchni oraz długości
prompt: Rozwiń kartę przed pierwszym przykładem rachunkowym, jeśli chcesz przypomnieć sobie przeliczanie cm², mm oraz μF, nF i pF na jednostki SI.
tabs:
  - label: Przedrostki i jednostki SI
    text: 'Pamiętaj wykładniki: $1\ \text{mm} = 10^{-3}\ \text{m}$, $1\ \mu\text{m} = 10^{-6}\ \text{m}$, $1\ \text{cm}^2 = (10^{-2}\ \text{m})^2 = 10^{-4}\ \text{m}^2$, $1\ \mu\text{F} = 10^{-6}\ \text{F}$, $1\ \text{nF} = 10^{-9}\ \text{F}$, $1\ \text{pF} = 10^{-12}\ \text{F}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i przedrostkach
```

Przeliczmy komplet parametrów kondensatora płaskiego z dielektrykiem w pierwszym przykładzie.

```derivation
title: 'Przykład 1 – parametry kondensatora płaskiego z folią polietylenową'
intro: 'Kondensator płaski zbudowano z dwóch okładek o polu powierzchni $S = 200\ \text{cm}^2$ każda, rozdzielonych w całości folią polietylenową o grubości $d = 0{,}10\ \text{mm}$ i względnej przenikalności elektrycznej $\varepsilon_r = 2{,}3$. Kondensator podłączono do źródła stałego napięcia $U = 100\ \text{V}$. Przyjmij $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$ i pomiń efekty brzegowe. Oblicz: a) pojemność $C$ kondensatora, b) ładunek $Q$ na dodatniej okładce, c) natężenie pola elektrycznego $E$ wewnątrz folii, d) energię $E_c$ zgromadzoną w kondensatorze.'
idea: 'Najpierw starannie przeliczamy powierzchnię na $\text{m}^2$ ($1\ \text{cm}^2 = 10^{-4}\ \text{m}^2$) i grubość na $\text{m}$ ($1\ \text{mm} = 10^{-3}\ \text{m}$). Następnie po kolei obliczamy $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$, $Q = C U$, $E = \frac{U}{d}$ oraz $E_c = \frac{1}{2} C U^2$.'
parts:
  - label: 'a) Pojemność kondensatora'
    task: 'C = \,?'
    steps:
      - text: 'Przeliczamy wymiary na jednostki SI: $S = 200\ \text{cm}^2 = 2{,}00 \cdot 10^{-2}\ \text{m}^2$, $d = 0{,}10\ \text{mm} = 1{,}0 \cdot 10^{-4}\ \text{m}$. Zapisujemy wzór na pojemność kondensatora płaskiego i kontrolujemy jednostkę:'
        eq: '\begin{gathered} C = \varepsilon_0 \varepsilon_r \frac{S}{d} \\ [C] = \frac{\text{F}}{\text{m}} \cdot 1 \cdot \frac{\text{m}^2}{\text{m}} = \text{F} \end{gathered}'
        op: 'Podstawiamy $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$, $\varepsilon_r = 2{,}3$, $S = 2{,}00 \cdot 10^{-2}\ \text{m}^2$ oraz $d = 1{,}0 \cdot 10^{-4}\ \text{m}$'
        why: 'Zauważamy, że iloraz $\frac{S}{d} = \frac{2{,}00 \cdot 10^{-2}}{1{,}0 \cdot 10^{-4}} = 2{,}0 \cdot 10^2\ \text{m}$.'
      - eq: '\begin{gathered} C = 8{,}85 \cdot 10^{-12} \cdot 2{,}3 \cdot \frac{2{,}00 \cdot 10^{-2}}{1{,}0 \cdot 10^{-4}}\ \text{F} \\ = 8{,}85 \cdot 2{,}3 \cdot 2{,}0 \cdot 10^{-10}\ \text{F} = 40{,}71 \cdot 10^{-10}\ \text{F} \end{gathered}'
        op: 'Zapisujemy wynik w nanofaradach ($1\ \text{nF} = 10^{-9}\ \text{F}$) i zaokrąglamy do dwóch cyfr znaczących'
    final: 'C \approx 4{,}1\ \text{nF}\ (4{,}07 \cdot 10^{-9}\ \text{F})'
  - label: 'b) Ładunek na dodatniej okładce'
    task: 'Q = \,?'
    steps:
      - text: 'Z definicji pojemności zapisujemy wzór na ładunek $Q$ oraz sprawdzamy jednostkę SI:'
        eq: 'Q = C U, \qquad [Q] = \text{F}\cdot\text{V} = \frac{\text{C}}{\text{V}}\cdot\text{V} = \text{C}'
        op: 'Podstawiamy niezaokrągloną wartość pośrednią $C = 4{,}071 \cdot 10^{-9}\ \text{F}$ oraz $U = 100\ \text{V}$'
        why: 'Użycie wartości pośredniej z zapasem cyfr zapobiega błędowi zaokrąglenia.'
      - eq: 'Q = 4{,}071 \cdot 10^{-9}\ \text{F} \cdot 100\ \text{V} = 4{,}071 \cdot 10^{-7}\ \text{C} = 0{,}4071\ \mu\text{C}'
        op: 'Zaokrąglamy wynik do dwóch cyfr znaczących'
    final: 'Q \approx 0{,}41\ \mu\text{C}\ (4{,}1 \cdot 10^{-7}\ \text{C})'
  - label: 'c) Natężenie pola wewnątrz folii'
    task: 'E = \,?'
    steps:
      - text: 'W jednorodnym polu między równoległymi okładkami natężenie pola wyraża się wzorem:'
        eq: 'E = \frac{U}{d}, \qquad [E] = \frac{\text{V}}{\text{m}}'
        op: 'Podstawiamy $U = 100\ \text{V}$ oraz $d = 1{,}0 \cdot 10^{-4}\ \text{m}$'
        why: 'Przy podłączonym źródle o stałym napięciu $U$ natężenie pola między okładkami wynosi $\frac{U}{d}$ niezależnie od $\varepsilon_r$.'
      - eq: 'E = \frac{100\ \text{V}}{1{,}0 \cdot 10^{-4}\ \text{m}} = 1{,}0 \cdot 10^6\ \frac{\text{V}}{\text{m}}'
        op: 'Zapisujemy wynik (wartość jest znacznie poniżej wytrzymałości elektrycznej polietylenu ok. $2 \cdot 10^7\ \text{V/m}$, więc nie dojdzie do przebicia)'
    final: 'E = 1{,}0 \cdot 10^6\ \text{V/m}'
  - label: 'd) Energia zgromadzona w kondensatorze'
    task: 'E_c = \,?'
    steps:
      - text: 'Zapisujemy wzór na energię pola elektrycznego w kondensatorze oraz kontrolujemy jednostkę SI:'
        eq: 'E_c = \frac{1}{2} C U^2, \qquad [E_c] = \text{F}\cdot\text{V}^2 = \frac{\text{C}}{\text{V}}\cdot\text{V}^2 = \text{C}\cdot\text{V} = \text{J}'
        op: 'Podstawiamy $C = 4{,}071 \cdot 10^{-9}\ \text{F}$ oraz $U = 100\ \text{V}$'
        why: 'Ten sam wynik daje również postać $E_c = \frac{1}{2} Q U$.'
      - eq: '\begin{gathered} E_c = \frac{1}{2} \cdot 4{,}071 \cdot 10^{-9}\ \text{F} \cdot (100\ \text{V})^2 \\ = 2{,}036 \cdot 10^{-5}\ \text{J} = 20{,}36\ \mu\text{J} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
    final: 'E_c \approx 20\ \mu\text{J}\ (2{,}0 \cdot 10^{-5}\ \text{J})'
```

## Dwa tryby modyfikacji kondensatora: Q = const kontra U = const

Analiza modyfikacji geometrii lub dielektryka w kondensatorze należy do najważniejszych problemów egzaminu maturalnego z fizyki rozszerzonej. Jak zmieniają się napięcie $U$, ładunek $Q$, pole $E$ i energia $E_c$, kiedy rozsuwamy okładki ($d \to k d$) albo wypełniamy przestrzeń między nimi jednorodnym dielektrykiem ($\varepsilon_r$)?

**Wszystko zależy od jednego pytania: czy kondensator jest podczas tej zmiany ODŁĄCZONY od baterii, czy PODŁĄCZONY do niej?**

```callout
kind: zapamietaj
title: Żelazna reguła wyboru wzoru na energię i analizy zmian w kondensatorze
text: |
  1. **Najpierw zawsze sprawdź zmianę pojemności $C$** ze wzoru $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$ (pojemność zależy WYŁĄCZNIE od geometrii okładek i rodzaju dielektryka, niezależnie od podłączenia baterii!).
  2. **Tryb A – kondensator ODŁĄCZONY od źródła ($Q = \text{const}$):** ładunek nie ma którędy uciec ani dopłynąć! Wyliczaj napięcie z $U = \frac{Q}{C}$, a energię **wyłącznie** ze wzoru z $Q$:
     $$
     E_c = \frac{Q^2}{2 C} \quad \implies \quad E_c \propto \frac{1}{C}
     $$
  3. **Tryb B – kondensator PODŁĄCZONY do źródła ($U = \text{const}$):** źródło utrzymuje stałe napięcie, pompując lub odbierając ładunek! Wyliczaj ładunek z $Q = C U$, a energię **wyłącznie** ze wzoru z $U$:
     $$
     E_c = \frac{1}{2} C U^2 \quad \implies \quad E_c \propto C
     $$
```

Porównaj oba tryby w jednej przejrzystej tabeli (przyjmujemy model kondensatora płaskiego bez efektów brzegowych, czyli $k d \ll \sqrt{S}$, oraz całkowite wypełnienie przestrzeni między okładkami jednorodnym dielektrykiem o względnej przenikalności $\varepsilon_r > 1$) – zwróć uwagę na wielkości, które **nie ulegają zmianie**!

| Wielkość | Tryb A: **odłączony** ($Q = \text{const}$) – rozsunięcie $d \to k d$ | Tryb A: **odłączony** ($Q = \text{const}$) – wsunięcie dielektryka ($\varepsilon_r$) | Tryb B: **podłączony** ($U = \text{const}$) – rozsunięcie $d \to k d$ | Tryb B: **podłączony** ($U = \text{const}$) – wsunięcie dielektryka ($\varepsilon_r$) |
| :--- | :--- | :--- | :--- | :--- |
| Pojemność $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$ | maleje $k$ razy | rośnie $\varepsilon_r$ razy | maleje $k$ razy | rośnie $\varepsilon_r$ razy |
| Ładunek $Q$ | **stały** | **stały** | maleje $k$ razy (odpływa do źródła) | rośnie $\varepsilon_r$ razy (dopływa ze źródła) |
| Napięcie $U$ | rośnie $k$ razy ($U = \frac{Q}{C}$) | maleje $\varepsilon_r$ razy ($U = \frac{Q}{C}$) | **stałe** | **stałe** |
| Pole $E = \frac{U}{d} = \frac{Q}{\varepsilon_0 \varepsilon_r S}$ | **stałe** (!) | maleje $\varepsilon_r$ razy | maleje $k$ razy | **stałe** (!) |
| Energia $E_c$ | rośnie $k$ razy ($E_c = \frac{Q^2}{2C}$) | maleje $\varepsilon_r$ razy ($E_c = \frac{Q^2}{2C}$) | maleje $k$ razy ($E_c = \frac{1}{2}CU^2$) | rośnie $\varepsilon_r$ razy ($E_c = \frac{1}{2}CU^2$) |

Sprawdźmy ten kontrast na konkretnych liczbach w Przykładzie 2 – zobaczymy dokładnie, kto wykonuje pracę w każdym z obu przypadków!

```derivation
prediction:
  question: 'Po odłączeniu źródła wsuwasz szkło. Która postać energii pokaże kierunek zmiany bez liczenia nowego napięcia?'
  choices:
    - label: '$E=Q^2/(2C)$'
      spoken: 'Energia równa kwadratowi ładunku podzielonemu przez podwojoną pojemność'
      correct: true
      feedback: 'Ładunek nie ma którędy odpłynąć. Przy stałym $Q$ cztery razy większa pojemność oznacza cztery razy mniejszą energię. Sprawdź teraz układ ze źródłem.'
    - label: '$E=CU^2/2$'
      spoken: 'Energia równa połowie iloczynu pojemności i kwadratu napięcia'
      correct: false
      feedback: 'To poprawna tożsamość, ale po odłączeniu zmieniają się oba czynniki. Podstaw $U=Q/C$ i skróć jedno $C$. Co teraz jest stałe?'
  figure:
    model: fizyka/bilans-kondensatora
    alt: 'Energia, ładunek i napięcie przed wsunięciem szkła i po nim w dwóch wariantach zasilania.'
title: 'Przykład 2 – wsunięcie płytki szklanej do kondensatora odłączonego i podłączonego'
intro: 'Powietrzny kondensator płaski ($\varepsilon_{r,0} \approx 1$) o początkowej pojemności $C_0 = 5{,}0\ \mu\text{F}$ naładowano do napięcia $U_0 = 20\ \text{V}$. Następnie przestrzeń między okładkami wypełniono całkowicie płytką szklaną o względnej przenikalności elektrycznej $\varepsilon_r = 4{,}0$ (pomijamy efekty brzegowe po wsunięciu płytki). Oblicz końcową pojemność, ładunek, napięcie oraz zmianę energii kondensatora $\Delta E_c$ (i wyjaśnij bilans energetyczny), jeśli płytkę wsunięto powoli: a) po **odłączeniu** kondensatora od baterii, b) przy kondensatorze **stale podłączonym** do baterii o stałym napięciu $20\ \text{V}$.'
idea: 'Najpierw wyznaczamy stan początkowy ($Q_0$ i $E_{c,0}$) oraz nową pojemność $C_1 = \varepsilon_r C_0$, która jest taka sama w obu podpunktach. W podpunkcie a) stały jest ładunek ($Q = Q_0$, wzór $E_c = \frac{Q^2}{2C}$), a w podpunkcie b) stałe jest napięcie ($U = U_0$, wzór $E_c = \frac{1}{2} C U^2$).'
parts:
  - label: 'Stan początkowy i nowa pojemność'
    task: 'Q_0 = \,?,\quad E_{c,0} = \,?,\quad C_1 = \,?'
    steps:
      - text: 'Zapisujemy wzory na początkowy ładunek $Q_0$, energię początkową $E_{c,0}$ oraz nową pojemność $C_1$:'
        eq: 'Q_0 = C_0 U_0,\qquad E_{c,0} = \frac{1}{2} C_0 U_0^2,\qquad C_1 = \varepsilon_r C_0'
        op: 'Podstawiamy $C_0 = 5{,}0\ \mu\text{F}$, $U_0 = 20\ \text{V}$ oraz $\varepsilon_r = 4{,}0$'
        why: 'Pojemność rośnie $\varepsilon_r = 4{,}0$ razy niezależnie od tego, czy bateria pozostaje podłączona.'
      - eq: '\begin{gathered} Q_0 = 5{,}0\ \mu\text{F} \cdot 20\ \text{V} = 100\ \mu\text{C} \\ E_{c,0} = \frac{1}{2} \cdot 5{,}0 \cdot 10^{-6}\ \text{F} \cdot (20\ \text{V})^2 = 1{,}0\ \text{mJ}, \qquad C_1 = 4{,}0 \cdot 5{,}0\ \mu\text{F} = 20\ \mu\text{F} \end{gathered}'
        op: 'Zestawiamy parametry wyjściowe przed analizą obu trybów'
    final: 'Q_0 = 100\ \mu\text{C},\quad E_{c,0} = 1{,}0\ \text{mJ},\quad C_1 = 20\ \mu\text{F}'
  - label: 'a) Kondensator ODŁĄCZONY od baterii (Q = const)'
    task: 'Q_1 = \,?,\quad U_1 = \,?,\quad \Delta E_{c,1} = \,?'
    steps:
      - text: 'Ładunek nie może odpłynąć ($Q_1 = Q_0$), więc nowe napięcie i nowa energia wynoszą na literach:'
        eq: 'U_1 = \frac{Q_0}{C_1} = \frac{U_0}{\varepsilon_r}, \qquad E_{c,1} = \frac{Q_0^2}{2 C_1} = \frac{E_{c,0}}{\varepsilon_r}'
        op: 'Podstawiamy $U_0 = 20\ \text{V}$, $E_{c,0} = 1{,}0\ \text{mJ}$ oraz $\varepsilon_r = 4{,}0$ i obliczamy $\Delta E_{c,1} = E_{c,1} - E_{c,0}$'
        why: 'Ponieważ $Q = \text{const}$, wzrost pojemności w mianowniku powoduje czterokrotny spadek napięcia oraz energii.'
      - eq: '\begin{gathered} U_1 = \frac{20\ \text{V}}{4{,}0} = 5{,}0\ \text{V}, \qquad E_{c,1} = \frac{1{,}0\ \text{mJ}}{4{,}0} = 0{,}25\ \text{mJ} \\ \Delta E_{c,1} = 0{,}25\ \text{mJ} - 1{,}0\ \text{mJ} = -0{,}75\ \text{mJ} \end{gathered}'
        op: 'Interpretujemy fizycznie ujemny znak zmiany energii'
        why: 'Energia pola zmalała o $0{,}75\ \text{mJ}$, ponieważ pole na skraju okładek **wciąga** spolaryzowaną płytkę szklaną do środka, wykonując dodatnią pracę mechaniczną $+0{,}75\ \text{mJ}$ (przy powolnym wsuwaniu odbieraną przez dłoń przytrzymującą płytkę).'
    final: 'Q_1 = 100\ \mu\text{C},\quad U_1 = 5{,}0\ \text{V},\quad \Delta E_{c,1} = -0{,}75\ \text{mJ}'
  - label: 'b) Kondensator PODŁĄCZONY do baterii (U = const)'
    task: 'Q_2 = \,?,\quad U_2 = \,?,\quad \Delta E_{c,2} = \,?'
    steps:
      - text: 'Bateria utrzymuje stałe napięcie ($U_2 = U_0$), więc nowy ładunek i nowa energia wyrażają się wzorami:'
        eq: 'Q_2 = C_1 U_0 = \varepsilon_r Q_0, \qquad E_{c,2} = \frac{1}{2} C_1 U_0^2 = \varepsilon_r E_{c,0}'
        op: 'Podstawiamy $\varepsilon_r = 4{,}0$, $Q_0 = 100\ \mu\text{C}$, $E_{c,0} = 1{,}0\ \text{mJ}$ i obliczamy $\Delta Q = Q_2 - Q_0$ oraz $\Delta E_{c,2} = E_{c,2} - E_{c,0}$'
        why: 'Przy stałym napięciu $U_0$ zarówno zgromadzony ładunek, jak i energia pola rosną wprost proporcjonalnie do pojemności.'
      - eq: '\begin{gathered} Q_2 = 400\ \mu\text{C}\ (\Delta Q = +300\ \mu\text{C}), \qquad E_{c,2} = 4{,}0\ \text{mJ} \\ \Delta E_{c,2} = 4{,}0\ \text{mJ} - 1{,}0\ \text{mJ} = +3{,}0\ \text{mJ} \end{gathered}'
        op: 'Sprawdzamy pełny bilans energetyczny z pracą baterii $W_{\text{bat}} = \Delta Q \cdot U_0$'
        why: 'Bateria wykonała pracę $W_{\text{bat}} = 300\ \mu\text{C} \cdot 20\ \text{V} = +6{,}0\ \text{mJ}$: dokładnie połowa ($+3{,}0\ \text{mJ}$) zwiększyła energię pola w kondensatorze, a druga połowa ($+3{,}0\ \text{mJ}$) pokryła pracę mechaniczną wciągania płytki (oraz ewentualne ciepło w przewodach przy szybkim wsunięciu)!'
    final: 'Q_2 = 400\ \mu\text{C},\quad U_2 = 20\ \text{V},\quad \Delta E_{c,2} = +3{,}0\ \text{mJ}'
result: 'Ta sama płytka szklana zmniejszyła energię kondensatora $4$ razy po odłączeniu baterii, ale zwiększyła ją $4$ razy przy podłączonej baterii! Zawsze sprawdzaj w treści zadania, czy źródło zostało odłączone.'
```

```scene
experiment: 'Ustaw przenikalność 4. Sprawdź, która postać energii pozwoli przewidzieć wynik z jedną zmienną. Użyj $CU^2/2$ lub $Q^2/(2C)$.'
model: fizyka/dielektryk
title: 'Dokąd płynie ładunek po wsunięciu dielektryka?'
caption: 'Za każdym razem zaczynasz od 1 nF i 12 V. Dielektryk całkowicie wypełnia szczelinę. Znaki na płytach odpowiadają swobodnym ładunkom, długość żółtych strzałek pokazuje natężenie pola.'
height: 434
start: steps
controls:
  - { id: 'przenikalnosc', label: 'Względna przenikalność', type: 'slider', min: 1, max: 4, step: 1, value: 1 }
  - id: zrodlo
    type: choice
    label: 'Połączenie'
    value: 1
    options: [{ value: 1, label: 'stałe U' }, { value: 0, label: 'stałe Q' }]
steps:
  - title: 'Stan początkowy'
    text: 'Między płytami jest próżnia. Zapamiętaj ładunek jednej okładki i energię kondensatora.'
    state: { przenikalnosc: 1, zrodlo: 1 }
  - title: 'Źródło podłączone'
    text: 'Przy trzykrotnie większej pojemności źródło dostarcza dodatkowy ładunek. Sprawdź, o ile wzrosła energia.'
    state: { przenikalnosc: 3, zrodlo: 1 }
  - title: 'Najpierw odłącz źródło'
    text: 'Powtórz próbę od stanu początkowego, tym razem po odłączeniu baterii. Napięcie i energia maleją, ładunek się nie zmienia.'
    state: { przenikalnosc: 3, zrodlo: 0 }
```

## Połączenie równoległe i szeregowe kondensatorów

W układach elektronicznych często łączymy kilka kondensatorów, aby uzyskać potrzebną pojemność lub wyższe dopuszczalne napięcie pracy.

1. **Połączenie równoległe:** wszystkie kondensatory są podłączone do tych samych dwóch węzłów, więc panuje na nich **takie samo napięcie** ($U_1 = U_2 = U$), a całkowity ładunek zgromadzony w baterii kondensatorów jest **sumą ładunków** ($Q = Q_1 + Q_2$):
   $$
   C_z U = C_1 U + C_2 U \implies C_z = C_1 + C_2 + \dots + C_n
   $$
   Intuicja geometryczna (dla kondensatorów o tym samym odstępie okładek $d$ i tym samym dielektryku): połączenie równoległe odpowiada zsumowaniu pól powierzchni okładek ($S = S_1 + S_2$), dlatego pojemność zastępcza **rośnie** powyżej każdej z pojemności składowych.

2. **Połączenie szeregowe** (dla kondensatorów początkowo nienaładowanych): między kondensatorami powstają odizolowane „wyspy” przewodzące, na których przez indukcję elektrostatyczną rozdzielają się równe ładunki – dlatego na każdym kondensatorze gromadzi się **taki sam ładunek** ($Q_1 = Q_2 = Q$), a **napięcia na kondensatorach się sumują** ($U = U_1 + U_2$):
   $$
   \frac{Q}{C_z} = \frac{Q}{C_1} + \frac{Q}{C_2} \implies \frac{1}{C_z} = \frac{1}{C_1} + \frac{1}{C_2} + \dots + \frac{1}{C_n}
   $$
   Dla dwóch kondensatorów wygodny wzór to $C_z = \frac{C_1 C_2}{C_1 + C_2}$. Intuicja geometryczna (dla kondensatorów o tej samej powierzchni okładek $S$ i tym samym dielektryku): połączenie szeregowe odpowiada zsumowaniu grubości warstw izolatora ($d = d_1 + d_2$), więc pojemność zastępcza jest **zawsze mniejsza** od najmniejszej ze składowych pojemności! (Zauważ, że wzory na łączenie kondensatorów mają postać odwrotną niż dla oporników!).

## Ładowanie i rozładowanie kondensatora w laboratorium oraz moc błysku

```callout
kind: doswiadczenie
title: Badanie ładowania i rozładowania kondensatora oraz pokaz błysku
text: |
  **Cel doświadczenia:** bezpośrednia obserwacja gromadzenia ładunku i energii w kondensatorze podczas ładowania ze źródła prądu stałego oraz uwalniania tej energii podczas rozładowania przez żarówkę lub diodę LED z opornikiem.

  **Układ pomiarowy i przyrządy:**
  - zasilacz prądu stałego (np. $6\text{–}9\ \text{V}$), przełącznik dwupozycyjny (pozycja 1: ładowanie, pozycja 2: rozładowanie),
  - kondensator elektrolityczny o dużej pojemności (np. $C = 2200\ \mu\text{F}$–$4700\ \mu\text{F}$ na napięcie znamionowe co najmniej $16\ \text{V}$),
  - odbiornik rozładowujący: mała żarówka $6\ \text{V}$ albo dioda LED z szeregowym opornikiem ochronnym $470\ \Omega$,
  - cyfrowy woltomierz o bardzo dużym oporze wewnętrznym ($R_V \ge 10\ \text{M}\Omega$, rozdzielczość $0{,}01\ \text{V}$) podłączony równolegle do okładek kondensatora oraz stoper (rozdzielczość $0{,}1\ \text{s}$).

  **Zmienne w doświadczeniu:**
  - *zmienna niezależna:* pojemność kondensatora $C$ oraz początkowe napięcie ładowania $U_0$;
  - *zmienna zależna:* czas świecenia odbiornika oraz przebieg napięcia $U(t)$ podczas rozładowania;
  - *czynniki kontrolowane:* ten sam odbiornik rozładowujący i ten sam opór obwodu.

  **Zasady BHP (KRYTYCZNE!):**
  - W przypadku **kondensatora elektrolitycznego** bezwzględnie przestrzegaj biegunowości (`+` kondensatora do `+` zasilacza, pasek z symbolem `−` do `−` zasilacza) oraz nie przekraczaj napisanego na obudowie napięcia znamionowego! Odwrotne podłączenie lub przepięcie powoduje gwałtowne wydzielenie gazu i rozerwanie obudowy kondensatora.
  - Kondensator naładowany do wyższego napięcia (np. powyżej $50\ \text{V}$, jak w lampach błyskowych lub zasilaczach sieciowych) magazynuje ładunek niebezpieczny nawet po odłączeniu od sieci – przed dotknięciem rozładowujemy go zawsze przez opornik mocy o izolowanych końcówkach.

  **Przebieg i wnioski:**
  1. W pozycji 1 przełącznika woltomierz pokazuje szybki wzrost napięcia do wartości $U_0$, po czym prąd ładowania zanika (dla prądu stałego w pełni naładowany kondensator stanowi przerwę w obwodzie).
  2. Po przełączeniu w pozycję 2 żarówka lub dioda LED rozbłyska jasno i stopniowo przygasa, podczas gdy wskazanie woltomierza maleje wykładniczo ku zeru. Zwiększenie napięcia ładowania $U_0$ dwukrotnie wydłuża i wzmacnia błysk znacznie bardziej niż dwukrotnie, ponieważ energia $E_c = \frac{1}{2} C U_0^2$ rośnie z **kwadratem napięcia** ($4$-krotnie)!

  **Opracowanie wyników:** notujemy w tabeli wskazania woltomierza $U(t)$ w stałych odstępach czasu (np. co $2{,}0\ \text{s}$ podczas rozładowania przez diodę LED z opornikiem), sporządzamy wykres zależności $U(t)$ oraz porównujemy obliczone energie początkowe $E_c = \frac{1}{2} C U_0^2$ z zaobserwowanym czasem świecenia odbiornika dla dwóch różnych napięć ładowania.
```

Policzmy na koniec średnią moc błysku kondensatora w prawdziwej lampie fotograficznej.

```derivation
title: 'Przykład 3 – energia i średnia moc rozładowania kondensatora w lampie błyskowej'
intro: 'Kondensator lampy błyskowej aparatu fotograficznego o pojemności $C = 400\ \mu\text{F}$ ($4{,}00 \cdot 10^{-4}\ \text{F}$) naładowano do napięcia $U = 300\ \text{V}$ ($3{,}00 \cdot 10^2\ \text{V}$), a następnie całkowicie rozładowano przez palnik ksenonowy w czasie $\Delta t = 1{,}0\ \text{ms}$. Oblicz: a) ładunek $Q$ przepływający przez palnik, b) energię $E_c$ oddaną przez kondensator, c) średnią moc elektryczną $P_{\text{śr}}$ podczas trwania błysku.'
idea: 'Z pojemności i napięcia obliczamy kolejno $Q = C U$, $E_c = \frac{1}{2} C U^2$, a następnie średnią moc jako iloraz oddanej energii i czasu trwania błysku: $P_{\text{śr}} = \frac{E_c}{\Delta t}$.'
parts:
  - label: 'a) Ładunek zgromadzony w kondensatorze'
    task: 'Q = \,?'
    steps:
      - text: 'Zapisujemy wzór na ładunek z definicji pojemności i kontrolujemy jednostkę SI:'
        eq: 'Q = C U, \qquad [Q] = \text{F}\cdot\text{V} = \text{C}'
        op: 'Podstawiamy $C = 4{,}00 \cdot 10^{-4}\ \text{F}$ oraz $U = 300\ \text{V}$'
        why: 'Przeliczenie mikrofaradów na farady daje wynik bezpośrednio w kulombach.'
      - eq: 'Q = 4{,}00 \cdot 10^{-4}\ \text{F} \cdot 300\ \text{V} = 0{,}12\ \text{C}'
        op: 'Zapisujemy wynik końcowy dla podpunktu a)'
    final: 'Q = 0{,}12\ \text{C}'
  - label: 'b) Energia błysku'
    task: 'E_c = \,?'
    steps:
      - text: 'Zapisujemy wzór na energię pola elektrycznego w kondensatorze i sprawdzamy jednostkę SI:'
        eq: 'E_c = \frac{1}{2} C U^2, \qquad [E_c] = \text{F}\cdot\text{V}^2 = \text{J}'
        op: 'Podstawiamy $C = 4{,}00 \cdot 10^{-4}\ \text{F}$ oraz $U = 300\ \text{V}$'
        why: 'Kwadrat napięcia wynosi $(300\ \text{V})^2 = 9{,}00 \cdot 10^4\ \text{V}^2$.'
      - eq: '\begin{gathered} E_c = \frac{1}{2} \cdot 4{,}00 \cdot 10^{-4}\ \text{F} \cdot (300\ \text{V})^2 \\ = 2{,}00 \cdot 10^{-4} \cdot 9{,}00 \cdot 10^4\ \text{J} = 18\ \text{J} \end{gathered}'
        op: 'Sprawdzamy wynik drugim wzorem: $\frac{1}{2} Q U = \frac{1}{2} \cdot 0{,}12\ \text{C} \cdot 300\ \text{V} = 18\ \text{J}$'
        why: 'Zgodność obu wzorów wyklucza błąd rachunkowy w potęgach dziesięciu.'
    final: 'E_c = 18\ \text{J}'
  - label: 'c) Średnia moc podczas błysku'
    task: 'P_{\text{śr}} = \,?'
    steps:
      - text: 'Zapisujemy wzór na średnią moc podczas rozładowania i kontrolujemy jednostkę SI:'
        eq: 'P_{\text{śr}} = \frac{E_c}{\Delta t}, \qquad [P_{\text{śr}}] = \frac{\text{J}}{\text{s}} = \text{W}'
        op: 'Podstawiamy $E_c = 18\ \text{J}$ oraz $\Delta t = 1{,}0\ \text{ms} = 1{,}0 \cdot 10^{-3}\ \text{s}$'
        why: 'Krótki czas rozładowania w mianowniku wielokrotnie zwiększa średnią moc impulsu.'
      - eq: 'P_{\text{śr}} = \frac{18\ \text{J}}{1{,}0 \cdot 10^{-3}\ \text{s}} = 1{,}8 \cdot 10^4\ \text{W} = 18\ \text{kW}'
        op: 'Zapisujemy odpowiedź końcową z dwiema cyframi znaczącymi'
    final: 'P_{\text{śr}} = 18\ \text{kW}'
result: 'Mimo skromnej energii $18\ \text{J}$ (tyle, ile potrzeba do podniesienia $2$-kilogramowej książki o niecały metr), uwolnienie jej w jedną milisekundę generuje chwilową moc aż $18\ \text{kW}$ – równoważną dziewięciu czajnikom elektrycznym pracującym naraz!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie. Zanim zaczniesz obliczenia w Zadaniu 1, podkreśl słowo „odłączono” – ono decyduje o wyborze właściwego wzoru na energię!

```reveal
title: 'Zadanie 1 – praca przy rozsuwaniu okładek odłączonego kondensatora'
prompt: 'Powietrzny kondensator płaski o pojemności początkowej $C_0 = 20\ \text{pF}$ naładowano do napięcia $U_0 = 200\ \text{V}$, a następnie **odłączono** od zasilacza. Potem powoli rozsunięto okładki tak, że ich wzajemny odstęp wzrósł dwukrotnie ($d_1 = 2 d_0$; zakładamy, że nadal $d_1 \ll \sqrt{S}$ i pomijamy efekty brzegowe). Oblicz: a) nową pojemność $C_1$ i nowe napięcie $U_1$ między okładkami, b) pracę zewnętrzną $W_{\text{zewn}}$ wykonaną podczas rozsuwania okładek, c) jak zmieniło się natężenie pola elektrycznego $E$ między okładkami.'
hint: 'Po odłączeniu zasilacza ładunek $Q = C_0 U_0$ jest stały! Dwukrotne zwiększenie $d$ zmniejsza pojemność $C$ dwukrotnie, co podwaja napięcie $U$ i podwaja energię $E_c = \frac{Q^2}{2C}$. Praca zewnętrzna jest równa przyrostowi energii $\Delta E_c = E_{c,1} - E_{c,0}$.'
idea: 'Rozsuwając przeciwnie naładowane okładki, pokonujemy ich wzajemne przyciąganie elektrostatyczne, więc wykonana praca zewnętrzna dokładnie powiększa energię pola elektrycznego wewnątrz kondensatora.'
parts:
  - label: 'a) Nowa pojemność i nowe napięcie'
    task: 'C_1 = \,?,\qquad U_1 = \,?'
    steps:
      - text: 'Ze wzoru $C = \varepsilon_0 \frac{S}{d}$ dla $d_1 = 2 d_0$ oraz z warunku stałości ładunku ($C_1 U_1 = C_0 U_0$) zapisujemy na literach:'
        eq: 'C_1 = \frac{C_0}{2}, \qquad U_1 = U_0 \frac{C_0}{C_1} = 2 U_0'
        op: 'Podstawiamy $C_0 = 20\ \text{pF}$ oraz $U_0 = 200\ \text{V}$'
        why: 'Kondensator jest odłączony od zasilacza, więc ładunek na okładkach nie może ulec zmianie.'
      - eq: 'C_1 = \frac{20\ \text{pF}}{2} = 10\ \text{pF}, \qquad U_1 = 2 \cdot 200\ \text{V} = 400\ \text{V}'
        op: 'Zapisujemy wyniki dla podpunktu a)'
    final: 'C_1 = 10\ \text{pF}, \qquad U_1 = 400\ \text{V}'
  - label: 'b) Praca zewnętrzna wykonana przy rozsuwaniu okładek'
    task: 'W_{\text{zewn}} = \,?'
    steps:
      - text: 'Przy powolnym rozsuwaniu okładek odłączonego kondensatora ($Q_0 = \text{const}$) praca siły zewnętrznej jest równa przyrostowi energii pola:'
        eq: '\begin{gathered} E_{c,0} = \frac{1}{2} C_0 U_0^2, \qquad E_{c,1} = \frac{Q_0^2}{2 C_1} = 2 E_{c,0} \\ W_{\text{zewn}} = E_{c,1} - E_{c,0} = E_{c,0} = \frac{1}{2} C_0 U_0^2 \qquad [W_{\text{zewn}}] = \text{F}\cdot\text{V}^2 = \text{J} \end{gathered}'
        op: 'Podstawiamy $C_0 = 20 \cdot 10^{-12}\ \text{F}$ oraz $U_0 = 200\ \text{V}$'
        why: 'Cała dodatnia praca mechaniczna przy rozsuwaniu przyciągających się okładek zamieniła się w dodatkową energię pola elektrycznego w powiększonej objętości między płytami.'
      - eq: '\begin{gathered} E_{c,0} = \frac{1}{2} \cdot 20 \cdot 10^{-12}\ \text{F} \cdot (200\ \text{V})^2 = 4{,}0 \cdot 10^{-7}\ \text{J} \\ E_{c,1} = 2 E_{c,0} = 8{,}0 \cdot 10^{-7}\ \text{J}, \qquad W_{\text{zewn}} = 4{,}0 \cdot 10^{-7}\ \text{J} = 0{,}40\ \mu\text{J} \end{gathered}'
        op: 'Zapisujemy wynik końcowy'
    final: 'W_{\text{zewn}} = 0{,}40\ \mu\text{J}\ (4{,}0 \cdot 10^{-7}\ \text{J})'
  - label: 'c) Zmiana natężenia pola między okładkami'
    task: '\frac{E_1}{E_0} = \,?'
    steps:
      - text: 'Porównujemy natężenie pola po rozsunięciu $E_1 = \frac{U_1}{d_1}$ z natężeniem początkowym $E_0 = \frac{U_0}{d_0}$:'
        eq: 'E_1 = \frac{U_1}{d_1} = \frac{2 U_0}{2 d_0} = \frac{U_0}{d_0} = E_0'
        op: 'Formułujemy wniosek (zgodny również ze wzorem $E = \frac{Q_0}{\varepsilon_0 S}$, w którym nie występuje odstęp $d$)'
    final: 'E_1 = E_0\ (\text{natężenie pola nie zmieniło się})'
```

```reveal
title: 'Zadanie 2 – połączenie równoległe i szeregowe dwóch kondensatorów'
prompt: 'Dwa początkowo nienaładowane kondensatory o pojemnościach $C_1 = 6{,}0\ \mu\text{F}$ oraz $C_2 = 3{,}0\ \mu\text{F}$ podłączono do źródła stałego napięcia $U = 12\ \text{V}$. Oblicz pojemność zastępczą $C_z$, ładunki $Q_1, Q_2$ oraz napięcia $U_1, U_2$ na każdym kondensatorze w dwóch układach: a) połączenie równoległe, b) połączenie szeregowe.'
hint: 'W połączeniu równoległym $U_1 = U_2 = U$ i $C_z = C_1 + C_2$. W połączeniu szeregowym $\frac{1}{C_z} = \frac{1}{C_1} + \frac{1}{C_2}$ oraz oba kondensatory mają TEN SAM ładunek $Q_1 = Q_2 = C_z U$, z którego dopiero wyliczasz napięcia $U_1 = \frac{Q}{C_1}$ i $U_2 = \frac{Q}{C_2}$!'
idea: 'Pamiętaj o sprawdzeniu wyników: w układzie równoległym ładunki muszą dać w sumie $Q_z = C_z U$, a w szeregowym napięcia na kondensatorach muszą dać w sumie $U_1 + U_2 = 12\ \text{V}$.'
parts:
  - label: 'a) Połączenie równoległe'
    task: 'C_{\text{równ}} = \,?,\quad Q_1, Q_2 = \,?,\quad U_1, U_2 = \,?'
    steps:
      - text: 'W połączeniu równoległym na obu kondensatorach panuje napięcie źródła ($U_1 = U_2 = U$), a pojemności się sumują:'
        eq: 'C_{\text{równ}} = C_1 + C_2, \qquad Q_1 = C_1 U, \qquad Q_2 = C_2 U'
        op: 'Podstawiamy $C_1 = 6{,}0\ \mu\text{F}$, $C_2 = 3{,}0\ \mu\text{F}$ oraz $U = 12\ \text{V}$'
        why: 'Większy kondensator gromadzi przy tym samym napięciu proporcjonalnie większy ładunek ($1\ \mu\text{F}\cdot 1\ \text{V} = 1\ \mu\text{C}$).'
      - eq: '\begin{gathered} C_{\text{równ}} = 6{,}0\ \mu\text{F} + 3{,}0\ \mu\text{F} = 9{,}0\ \mu\text{F} \\ Q_1 = 6{,}0\ \mu\text{F} \cdot 12\ \text{V} = 72\ \mu\text{C}, \qquad Q_2 = 3{,}0\ \mu\text{F} \cdot 12\ \text{V} = 36\ \mu\text{C} \end{gathered}'
        op: 'Sprawdzamy sumę ładunków: $Q_1 + Q_2 = 108\ \mu\text{C} = 9{,}0\ \mu\text{F} \cdot 12\ \text{V}$'
    final: '\begin{gathered} C_{\text{równ}} = 9{,}0\ \mu\text{F},\quad U_1 = U_2 = 12\ \text{V}, \\ Q_1 = 72\ \mu\text{C},\quad Q_2 = 36\ \mu\text{C} \end{gathered}'
  - label: 'b) Połączenie szeregowe'
    task: 'C_{\text{szer}} = \,?,\quad Q_1, Q_2 = \,?,\quad U_1, U_2 = \,?'
    steps:
      - text: 'W połączeniu szeregowym wyznaczamy pojemność zastępczą ze wzoru na dwa kondensatory:'
        eq: 'C_{\text{szer}} = \frac{C_1 C_2}{C_1 + C_2}'
        op: 'Podstawiamy $C_1 = 6{,}0\ \mu\text{F}$ oraz $C_2 = 3{,}0\ \mu\text{F}$'
        why: 'Pojemność zastępcza musi być mniejsza od $3{,}0\ \mu\text{F}$.'
      - eq: 'C_{\text{szer}} = \frac{6{,}0 \cdot 3{,}0}{6{,}0 + 3{,}0}\ \mu\text{F} = \frac{18}{9{,}0}\ \mu\text{F} = 2{,}0\ \mu\text{F}'
        op: 'Obliczamy wspólny ładunek obu początkowo nienaładowanych kondensatorów $Q_1 = Q_2 = Q = C_{\text{szer}} U$'
        why: 'W połączeniu szeregowym ładunek wyindukowany na obu kondensatorach jest jednakowy.'
      - eq: 'Q_1 = Q_2 = Q = 2{,}0\ \mu\text{F} \cdot 12\ \text{V} = 24\ \mu\text{C}'
        op: 'Wyznaczamy napięcie na każdym kondensatorze ze wzorów $U_1 = \frac{Q}{C_1}$ oraz $U_2 = \frac{Q}{C_2}$'
        why: 'Na kondensatorze o MNIEJSZEJ pojemności odkłada się WIĘKSZE napięcie!'
      - eq: '\begin{gathered} U_1 = \frac{24\ \mu\text{C}}{6{,}0\ \mu\text{F}} = 4{,}0\ \text{V} \\ U_2 = \frac{24\ \mu\text{C}}{3{,}0\ \mu\text{F}} = 8{,}0\ \text{V} \end{gathered}'
        op: 'Kontrolujemy sumę napięć: $U_1 + U_2 = 4{,}0\ \text{V} + 8{,}0\ \text{V} = 12\ \text{V} = U$'
    final: '\begin{gathered} C_{\text{szer}} = 2{,}0\ \mu\text{F},\quad Q_1 = Q_2 = 24\ \mu\text{C}, \\ U_1 = 4{,}0\ \text{V},\quad U_2 = 8{,}0\ \text{V} \end{gathered}'
```

```reveal
title: 'Zadanie 3 – defibrylator medyczny: napięcie pracy i powierzchnia zwiniętej folii'
prompt: 'Kondensator medycznego defibrylatora ma pojemność $C = 50\ \mu\text{F}$ i magazynuje energię $E_c = 225\ \text{J}$. Przyjmij $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$. Oblicz: a) napięcie $U$, do którego należy naładować kondensator, oraz zgromadzony na nim ładunek $Q$, b) jaką powierzchnię okładek $S$ musiałby mieć taki kondensator płaski (pomijając efekty brzegowe), gdyby jego dielektrykiem była cienka folia polimerowa o grubości $d = 20\ \mu\text{m}$ i względnej przenikalności elektrycznej $\varepsilon_r = 3{,}0$.'
hint: 'W podpunkcie a) wyznacz $U = \sqrt{\frac{2 E_c}{C}}$ ze wzoru $E_c = \frac{1}{2} C U^2$. W podpunkcie b) przekształć wzór $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$ względem pola powierzchni $S$, pamiętając o zamianie $20\ \mu\text{m} = 2{,}0 \cdot 10^{-5}\ \text{m}$!'
idea: 'Rachunek powierzchni pokazuje inżynierski sekret współczesnych kondensatorów: aby osiągnąć pojemność rzędu kilkudziesięciu mikrofaradów, potrzeba dziesiątek metrów kwadratowych ultracienkiej folii zwiniętej ciasno w niewielki walec.'
parts:
  - label: 'a) Napięcie ładowania i ładunek kondensatora'
    task: 'U = \,?,\qquad Q = \,?'
    steps:
      - text: 'Przekształcamy wzór na energię kondensatora $E_c = \frac{1}{2} C U^2$ względem napięcia $U$ i kontrolujemy jednostkę SI:'
        eq: '\begin{gathered} U = \sqrt{\frac{2 E_c}{C}} \\ [U] = \sqrt{\frac{\text{J}}{\text{C/V}}} = \sqrt{\frac{\text{C}\cdot\text{V}}{\text{C/V}}} = \text{V} \end{gathered}'
        op: 'Podstawiamy $E_c = 225\ \text{J}$ oraz $C = 50 \cdot 10^{-6}\ \text{F}$'
        why: 'Iloraz $\frac{450}{50} = 9{,}0$, a $\frac{1}{10^{-6}} = 10^6$, więc pod pierwiastkiem otrzymujemy dokładny kwadrat!'
      - eq: '\begin{gathered} U = \sqrt{\frac{2 \cdot 225\ \text{J}}{50 \cdot 10^{-6}\ \text{F}}} = \sqrt{9{,}0 \cdot 10^6}\ \text{V} \\ = 3{,}0 \cdot 10^3\ \text{V} = 3{,}0\ \text{kV} \end{gathered}'
        op: 'Zapisujemy wzór na ładunek $Q = C U$ (jednostka: $\text{F}\cdot\text{V} = \text{C}$) i podstawiamy wartości'
        why: 'Ładunek $0{,}15\ \text{C}$ przy napięciu $3{,}0\ \text{kV}$ oddaje w kilka milisekund impuls zdolny przywrócić prawidłowy rytm serca.'
      - eq: 'Q = C U = 50 \cdot 10^{-6}\ \text{F} \cdot 3{,}0 \cdot 10^3\ \text{V} = 0{,}15\ \text{C}'
        op: 'Zapisujemy wyniki końcowe dla podpunktu a)'
    final: 'U = 3{,}0\ \text{kV}, \qquad Q = 0{,}15\ \text{C}'
  - label: 'b) Wymagana powierzchnia okładek'
    task: 'S = \,?'
    steps:
      - text: 'Wyznaczamy powierzchnię $S$ ze wzoru $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$ i sprawdzamy jednostkę SI:'
        eq: 'S = \frac{C d}{\varepsilon_0 \varepsilon_r}, \qquad [S] = \frac{\text{F}\cdot\text{m}}{\text{F/m}} = \text{m}^2'
        op: 'Podstawiamy $C = 50 \cdot 10^{-6}\ \text{F}$, $d = 2{,}0 \cdot 10^{-5}\ \text{m}$, $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$ oraz $\varepsilon_r = 3{,}0$'
        why: 'Licznik wynosi $1{,}0 \cdot 10^{-9}\ \text{F}\cdot\text{m}$, a mianownik $26{,}55 \cdot 10^{-12}\ \text{F/m}$.'
      - eq: '\begin{gathered} S = \frac{50 \cdot 10^{-6} \cdot 2{,}0 \cdot 10^{-5}}{8{,}85 \cdot 10^{-12} \cdot 3{,}0}\ \text{m}^2 \\ = \frac{1{,}0 \cdot 10^{-9}}{2{,}655 \cdot 10^{-11}}\ \text{m}^2 \approx 37{,}7\ \text{m}^2 \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
    final: 'S \approx 38\ \text{m}^2'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – kondensator płaski, energia i dielektryk'
questions:
  - question: 'Kondensator płaski o pojemności $C$ naładowano do napięcia $U$. Następnie zwiększono napięcie na tym samym kondensatorze trzykrotnie (do $3U$), nie przekraczając napięcia przebicia. Jak zmieniły się pojemność $C$ oraz zmagazynowana energia $E_c$?'
    options:
      - text: 'Pojemność wzrosła $3$ razy, a energia wzrosła $3$ razy.'
        feedback: 'Pojemność $C$ zależy wyłącznie od budowy kondensatora, a nie od napięcia! Ponadto w energii $E_c = \frac{1}{2}CU^2$ napięcie stoi w kwadracie.'
      - text: 'Pojemność nie zmieniła się, a energia wzrosła $9$ razy.'
        correct: true
      - text: 'Pojemność zmalała $3$ razy, a energia wzrosła $3$ razy.'
        feedback: 'Nie dzielimy $C$ przez $3$: gdy $U$ rośnie $3$ razy, to ładunek $Q$ rośnie również $3$ razy, więc $C = \frac{Q}{U}$ pozostaje stałe.'
      - text: 'Pojemność nie zmieniła się, a energia wzrosła $3$ razy.'
        feedback: 'Wzrost napięcia $3$ razy powoduje $3$-krotny wzrost ładunku $Q$, a ponieważ $E_c = \frac{1}{2}QU = \frac{1}{2}CU^2$, energia rośnie $3^2 = 9$ razy!'
    explanation: 'Pojemność kondensatora zależy tylko od jego geometrii i dielektryka ($C = \text{const}$), a energia $E_c = \frac{1}{2}CU^2$ rośnie z kwadratem napięcia ($3^2 = 9$ razy).'
  - question: 'Powietrzny kondensator płaski naładowano baterią, a następnie **odłączono** od baterii. Co stanie się z natężeniem pola elektrycznego $E$ między okładkami, gdy dwukrotnie zwiększymy odległość $d$ między okładkami (pomijając efekty brzegowe)?'
    options:
      - text: 'Natężenie pola $E$ zmaleje $2$ razy.'
        feedback: 'Tak byłoby tylko przy PODŁĄCZONEJ baterii ($U = \text{const}$, więc $E = \frac{U}{d}$ maleje $2$ razy). Tutaj bateria jest odłączona, więc $U$ rośnie $2$ razy razem z $d$!'
      - text: 'Natężenie pola $E$ wzrośnie $2$ razy.'
        feedback: 'Napięcie wzrosło $2$ razy, ale odległość $d$ w mianowniku $E = \frac{U}{d}$ wzrosła również $2$ razy – czynniki $2$ znoszą się!'
      - text: 'Natężenie pola $E$ nie ulegnie zmianie.'
        correct: true
      - text: 'Natężenie pola $E$ zmaleje $4$ razy.'
        feedback: 'W kondensatorze płaskim pole jest jednorodne i dla stałego ładunku $Q$ wynosi $E = \frac{Q}{\varepsilon_0 S}$ – w tym wzorze w ogóle nie występuje odstęp $d$!'
    explanation: 'Dla odłączonego kondensatora $Q = \text{const}$, więc z $E = \frac{Q}{\varepsilon_0 \varepsilon_r S}$ (albo $E = \frac{U}{d}$, gdzie zarówno $U$, jak i $d$ rosną $2$ razy) natężenie pola pozostaje stałe.'
  - question: 'Do kondensatora płaskiego **stale podłączonego** do baterii o stałym napięciu $U$ wsunięto płytkę dielektryka o względnej przenikalności $\varepsilon_r = 3$, całkowicie wypełniając przestrzeń między okładkami. Jak zmieniła się energia $E_c$ zgromadzona w kondensatorze?'
    options:
      - text: 'Wzrosła $3$ razy.'
        correct: true
      - text: 'Zmalała $3$ razy.'
        feedback: 'Spadek energii $3$ razy zaszedłby po ODŁĄCZENIU baterii ($Q = \text{const}$, $E_c = \frac{Q^2}{2C}$). Gdy bateria jest podłączona ($U = \text{const}$), stosujemy $E_c = \frac{1}{2}CU^2$!'
      - text: 'Wzrosła $9$ razy.'
        feedback: 'Pojemność $C$ stoi w pierwszej potędze we wzorze $E_c = \frac{1}{2}CU^2$, więc energia rośnie dokładnie $\varepsilon_r = 3$ razy, a nie $\varepsilon_r^2$ razy.'
      - text: 'Pozostała bez zmian, bo napięcie $U$ się nie zmieniło.'
        feedback: 'Przy stałym napięciu wzrosła pojemność $C$ (i bateria dopompowała $3$ razy większy ładunek), więc energia pola wzrosła $3$ razy.'
    explanation: 'Przy podłączonej baterii napięcie $U$ jest stałe, a pojemność rośnie $\varepsilon_r = 3$ razy ($C'' = 3C$). Ze wzoru $E_c = \frac{1}{2}CU^2$ energia kondensatora rośnie również $3$ razy.'
  - question: 'Dwa kondensatory o pojemnościach $C_1 = 4\ \mu\text{F}$ oraz $C_2 = 12\ \mu\text{F}$ połączono **szeregowo**. Ile wynosi pojemność zastępcza $C_z$ tego układu?'
    options:
      - text: '$16\ \mu\text{F}$'
        feedback: 'Suma $C_1 + C_2 = 16\ \mu\text{F}$ obowiązuje dla połączenia RÓWNOLEGŁEGO, a nie szeregowego!'
      - text: '$8\ \mu\text{F}$'
        feedback: 'Pojemność zastępcza połączenia szeregowego jest zawsze mniejsza nawet od mniejszej z pojemności składowych ($4\ \mu\text{F}$), a nie jest ich średnią arytmetyczną.'
      - text: '$0{,}33\ \mu\text{F}$'
        feedback: 'Policzono odwrotność $\frac{1}{C_z} = \frac{1}{4} + \frac{1}{12} = \frac{4}{12} = \frac{1}{3}\ \mu\text{F}^{-1}$, ale zapomniano odwrócić wynik na końcu!'
      - text: '$3\ \mu\text{F}$'
        correct: true
    explanation: 'Dla połączenia szeregowego dwóch kondensatorów: $C_z = \frac{C_1 C_2}{C_1 + C_2} = \frac{4 \cdot 12}{4 + 12}\ \mu\text{F} = \frac{48}{16}\ \mu\text{F} = 3\ \mu\text{F}$.'
  - question: 'Dlaczego w doświadczeniu z kondensatorem elektrolitycznym należy bezwzględnie pilnować oznaczeń biegunów „$+$” i „$-$” na obudowie kondensatora?'
    options:
      - text: 'Ponieważ odwrotnie podłączony kondensator elektrolityczny nie ma w ogóle żadnej pojemności.'
        feedback: 'Problem jest znacznie poważniejszy niż brak pojemności – dotyczy bezpieczeństwa w laboratorium!'
      - text: 'Ponieważ odwrotna polaryzacja niszczy cienką warstwę tlenku stanowiącą izolator, powodując gwałtowny przepływ prądu, przegrzanie, wydzielenie gazu i ryzyko rozerwania obudowy.'
        correct: true
      - text: 'Ponieważ odwrotne podłączenie powoduje zamianę znaku stałej elektrycznej $\varepsilon_0$ na ujemny.'
        feedback: 'Stała fizyczna $\varepsilon_0$ jest zawsze dodatnią stałą przyrody.'
      - text: 'Ponieważ w kondensatorze elektrolitycznym elektrony przeskakują bezpośrednio przez dielektryk w trakcie normalnej pracy.'
        feedback: 'W sprawnym, poprawnie podłączonym kondensatorze izolator nie przewodzi elektronów między okładkami.'
    explanation: 'W kondensatorze elektrolitycznym dielektrykiem jest ultracienka warstwa tlenku metalu utrzymywana wyłącznie przy właściwej polaryzacji. Odwrotne napięcie prowadzi do jej rozpadu, zwarcia, wydzielenia gazu i wybuchu obudowy.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Pojemność i kondensator płaski:** $C = \frac{Q}{U}\ [\text{F} = \text{C/V}]$ zależy wyłącznie od budowy kondensatora, a nie od $Q$ czy $U$. Dla kondensatora płaskiego $C = \varepsilon_0 \varepsilon_r \frac{S}{d}$ ($\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$), a jednorodne pole między okładkami wynosi $E = \frac{U}{d} = \frac{Q}{\varepsilon_0 \varepsilon_r S}$.
  - **Energia pola w kondensatorze:** pole trójkąta pod liniowym wykresem $u(q) = \frac{q}{C}$ daje trzy równoważne wzory: $E_c = \frac{1}{2} Q U = \frac{1}{2} C U^2 = \frac{Q^2}{2 C}$.
  - **Tryb odłączony ($Q = \text{const}$) kontra podłączony ($U = \text{const}$):** przy odłączonej baterii używamy $U = \frac{Q}{C}$ i $E_c = \frac{Q^2}{2C}$ (rozsunięcie okładek zwiększa $U$ i $E_c$, zostawiając $E$ bez zmian; wsunięcie dielektryka zmniejsza $U$, $E$ i $E_c$). Przy podłączonej baterii używamy $Q = C U$ i $E_c = \frac{1}{2} C U^2$ (wsunięcie dielektryka zwiększa $Q$ i $E_c$, zostawiając $E$ bez zmian!).
  - **Łączenie kondensatorów:** równolegle $C_z = C_1 + C_2$ (to samo napięcie $U$, ładunki się dodają); szeregowo $\frac{1}{C_z} = \frac{1}{C_1} + \frac{1}{C_2}$ (ten sam ładunek $Q$, napięcia się dodają, a na mniejszym kondensatorze odkłada się większe napięcie).
  - **BHP i zastosowania:** kondensatory gromadzą energię i potrafią uwalniać ją z ogromną mocą w milisekundach (lampy błyskowe, defibrylatory); w laboratorium przy kondensatorach elektrolitycznych pilnujemy biegunowości, a kondensatory wysokonapięciowe rozładowujemy bezpiecznie przez opornik.
```
