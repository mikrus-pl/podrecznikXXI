---
title: "Siła sprężystości i prawo Hooke'a. Od czego zależy okres drgań ciężarka?"
requirements: ["IV.1", "IV.5.a"]
minutes: 45
status: szkic
goals:
  - opiszesz, jak siła sprężystości zależy od wydłużenia sprężyny (prawo Hooke'a),
  - wyznaczysz współczynnik sprężystości z pomiaru i z wykresu F(x),
  - zaplanujesz i przeprowadzisz badanie, jak okres drgań ciężarka na sprężynie zależy od jego masy,
  - wyjaśnisz, dlaczego cięższy ciężarek drga wolniej, a okres wahadła od masy nie zależy.
keywords: [siła sprężystości, prawo Hooke'a, współczynnik sprężystości, wydłużenie, okres drgań, masa ciężarka, doświadczenie]
---

## Co ciągnie ciężarek z powrotem?

Zawieś ciężarek na sprężynie, pociągnij go w dół i puść. Ciężarek rusza w górę, mija położenie równowagi, zwalnia i zawraca. Za każdym razem coś ciągnie go z powrotem ku środkowi.

Tym czymś jest sprężyna. W tej lekcji sprawdzisz, jak mocno ciągnie – i dlaczego to wystarcza, żeby ciężarek drgał. Na końcu zaplanujesz doświadczenie: czy cięższy ciężarek drga szybciej, czy wolniej?

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia znasz z poprzedniej lekcji.
tabs:
  - label: Położenie równowagi
    text: 'Miejsce, w którym ciało wisiałoby w spoczynku. Drgające ciało porusza się wokół niego.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/drgania-okres-czestotliwosc
    linkLabel: Wróć do lekcji o drganiach
  - label: Okres drgań
    text: 'Czas jednego pełnego drgania, oznaczany $T$. Mierzymy go w sekundach.'
  - label: Ciężar
    text: 'Ciało o masie $m$ jest przyciągane przez Ziemię siłą $F_g = m \cdot g$. W tej lekcji przyjmujemy $g = 10\ \frac{\text{N}}{\text{kg}}$, więc ciężarek $50\ \text{g}$ ma ciężar $0{,}5\ \text{N}$.'
```

## Sprężyna i ciężarki

Zacznij od prostego pomiaru. Na sprężynie wieszamy kolejne ciężarki po $50\ \text{g}$ i odczytujemy na linijce, o ile wydłużyła się sprężyna. Każdy pomiar trafia na wykres.

```scene
model: fizyka/sprezyna-i-ciezarek
title: Jak sprężyna odpowiada na obciążenie?
caption: 'Dokładaj i zdejmuj ciężarki przyciskami w scenie. Każde nowe obciążenie dodaje punkt na wykresie F(x). Model: g = 10 N/kg, masę sprężyny pomijamy.'
height: 460
params: { tryb: hooke }
controls:
  - { id: ciezarki, label: Liczba ciężarków po 50 g, type: slider, min: 0, max: 6, step: 1, value: 0 }
  - id: k
    label: Sprężyna
    type: choice
    value: 10
    options:
      - { value: 10, label: miękka }
      - { value: 25, label: twardsza }
  - { id: sily, label: Pokaż siły, type: toggle, value: true }
steps:
  - title: Sprężyna bez obciążenia
    text: 'Sprężyna wisi swobodnie. Zero linijki ustawiamy na wysokości wskaźnika – od tego miejsca będziemy mierzyć **wydłużenie** $x$.'
    focus: linijka
    state: { tryb: hooke, k: 10, ciezarki: 0, punkty: "" }
  - title: Jeden ciężarek
    text: 'Wieszamy ciężarek $50\ \text{g}$ o ciężarze $0{,}5\ \text{N}$. Sprężyna chwilę drga, a potem staje wydłużona o $5\ \text{cm}$. W spoczynku dwie siły się równoważą: ciężar ciągnie w dół, a **siła sprężystości** – w górę. Obie mają po $0{,}5\ \text{N}$.'
    focus: sila-sprezystosci
    state: { tryb: hooke, k: 10, ciezarki: 1, punkty: "" }
  - title: Dwa razy większa siła
    text: 'Dwa ciężarki ciągną siłą $1\ \text{N}$. Wydłużenie wynosi teraz $10\ \text{cm}$ – też dwa razy więcej. Na wykresie są już dwa punkty.'
    focus: wykres
    state: { tryb: hooke, k: 10, ciezarki: 2, punkty: "1" }
  - title: Punkty na prostej
    text: 'Przy trzech i czterech ciężarkach wydłużenie wynosi $15\ \text{cm}$ i $20\ \text{cm}$. Wszystkie punkty leżą na **prostej przechodzącej przez zero**. Siła sprężystości jest wprost proporcjonalna do wydłużenia, a iloraz $F : x$ wynosi zawsze $10\ \frac{\text{N}}{\text{m}}$.'
    focus: wykres
    state: { tryb: hooke, k: 10, ciezarki: 4, punkty: "1,2,3" }
  - title: Twardsza sprężyna
    text: 'Bierzemy twardszą sprężynę. Ten sam ciężarek wydłuża ją tylko o $2\ \text{cm}$. Punkty znów leżą na prostej przez zero, ale prosta jest bardziej stroma: iloraz $F : x$ wynosi $25\ \frac{\text{N}}{\text{m}}$.'
    focus: wykres
    state: { tryb: hooke, k: 25, ciezarki: 3, punkty: "1,2" }
  - title: Twoja kolej
    text: 'Wybierz sprężynę i dokładaj ciężarki. Sprawdź, czy iloraz $F : x$ zależy od liczby ciężarków, czy tylko od sprężyny.'
    state: { tryb: hooke, k: 10, ciezarki: 0, punkty: "" }
parts:
  - id: statyw
    name: Statyw
    text: Sztywny uchwyt. Górny koniec sprężyny się nie przesuwa, więc całe wydłużenie odczytujemy przy dolnym końcu.
  - id: sprezyna
    name: Sprężyna
    text: 'Rozciągnięta ciągnie zawieszone ciało ku górze. Im bardziej ją rozciągniesz, tym mocniej ciągnie.'
  - id: ciezarki
    name: Ciężarki
    text: 'Krążki po $50\ \text{g}$. Każdy ma ciężar $0{,}5\ \text{N}$, więc liczba krążków mówi, jaką siłą ciągniemy sprężynę.'
  - id: linijka
    name: Linijka
    text: 'Zero jest na wysokości wskaźnika nieobciążonej sprężyny. Odczyt to wydłużenie $x$.'
  - id: wskaznik
    name: Wskaźnik
    text: Pozioma kreska na dolnym końcu sprężyny. Wskazuje jego położenie na linijce.
  - id: sila-sprezystosci
    name: Siła sprężystości
    text: 'Siła, którą rozciągnięta sprężyna działa na ciężarek. Skierowana w górę, czyli przeciwnie do wydłużenia.'
  - id: sila-ciezkosci
    name: Siła ciężkości
    text: 'Ciężar krążków $F_g = m \cdot g$, skierowany w dół. W spoczynku równoważy go siła sprężystości.'
  - id: wykres
    name: Wykres F(x)
    text: 'Każdy punkt to jeden pomiar: wydłużenie na osi poziomej, siła sprężystości na pionowej. Punkty układają się na prostej przez zero.'
  - id: odczyt
    name: Odczyty
    text: 'Siła $F$, wydłużenie $x$ i ich iloraz $F : x$. Dla jednej sprężyny iloraz się nie zmienia.'
```

Nazwijmy teraz to, co widać na wykresie.

```callout
kind: definicja
title: Prawo Hooke'a
text: |
  Wartość siły sprężystości jest wprost proporcjonalna do wydłużenia sprężyny:

  $$
  F_s = k \cdot x
  $$

  $x$ to wydłużenie (albo skrócenie) sprężyny, a $k$ to **współczynnik sprężystości**. Jednostką $k$ jest $1\ \frac{\text{N}}{\text{m}}$. Współczynnik mówi, jakiej siły potrzeba, żeby wydłużyć sprężynę o $1\ \text{m}$. Twarda sprężyna ma duże $k$, miękka – małe.

  Siła sprężystości jest zawsze skierowana **przeciwnie** do odkształcenia: rozciągnięta sprężyna ciągnie, ściśnięta – pcha.
```

Skąd bierze się ta siła? Sprężyna to zwinięty drut. Gdy ją rozciągasz, drut lekko się skręca, a atomy metalu odsuwają się od swoich zwykłych miejsc. Siły między atomami ciągną je z powrotem. Przy małych przesunięciach siła powrotu jest proporcjonalna do przesunięcia – dlatego wykres jest prostą.

Prawo Hooke'a ma swoją granicę. Jeśli sprężynę rozciągniesz za mocno, przekroczysz **granicę sprężystości**: po zdjęciu ciężarka sprężyna nie wraca do dawnej długości, a punkty na wykresie przestają leżeć na prostej.

```callout
kind: ciekawostka
title: Zagadka Roberta Hooke'a
text: 'Angielski uczony Robert Hooke ogłosił swoje odkrycie w 1676 roku jako zaszyfrowany ciąg liter „ceiiinosssttuv”. Rozwiązanie podał dwa lata później: po łacinie „ut tensio, sic vis”, czyli „jakie wydłużenie, taka siła”. Tak w XVII wieku zabezpieczano pierwszeństwo odkrycia, zanim opisano je w całości.'
```

## Współczynnik sprężystości z pomiaru

Współczynnik $k$ wyznaczysz z jednego pomiaru albo – dokładniej – z nachylenia prostej na wykresie $F(x)$.

```derivation
title: Przykład – współczynnik sprężystości z pomiaru
task: 'm = 200\ \text{g}, \quad x = 8\ \text{cm}, \quad k = \ ?'
idea: 'W spoczynku siła sprężystości równoważy ciężar ciężarka, więc $F_s = m \cdot g$. Wystarczy podzielić tę siłę przez wydłużenie wyrażone w metrach.'
steps:
  - eq: 'F_s = m \cdot g = 0{,}2\ \text{kg} \cdot 10\ \tfrac{\text{N}}{\text{kg}} = 2\ \text{N}'
    op: 'Wydłużenie zamieniamy na metry'
    why: 'Współczynnik $k$ podajemy w niutonach na metr, więc $8\ \text{cm}$ zapisujemy jako $0{,}08\ \text{m}$.'
  - eq: 'k = \frac{F_s}{x} = \frac{2\ \text{N}}{0{,}08\ \text{m}}'
    op: 'Dzielimy'
  - eq: 'k = 25\ \tfrac{\text{N}}{\text{m}}'
final: 'k = 25\ \tfrac{\text{N}}{\text{m}}'
result: 'Sprężyna ma współczynnik sprężystości $25\ \frac{\text{N}}{\text{m}}$: każdy niuton siły wydłuża ją o $4\ \text{cm}$.'
```

Gdy masz kilka pomiarów, nanieś je na wykres $F(x)$ i poprowadź prostą przez zero tak, żeby punkty leżały jak najbliżej niej. Nachylenie tej prostej to $k$. Jeden wynik może być obarczony błędem odczytu, a prosta poprowadzona przez wiele punktów uśrednia te błędy.

## Od czego zależy okres drgań ciężarka?

Pamiętasz wahadło z poprzedniej lekcji? Jego okres **nie zależał od masy** ciężarka. Czy z ciężarkiem na sprężynie jest tak samo? Odpowiedzi nie da się zgadnąć – trzeba ją sprawdzić doświadczeniem.

```steps
title: Plan doświadczenia
steps:
  - icon: ❓
    title: Problem badawczy
    text: 'Jak okres drgań ciężarka na sprężynie zależy od masy ciężarka?'
  - icon: 💡
    title: Hipoteza
    text: 'Na przykład: „Im większa masa ciężarka, tym dłuższy okres drgań”. Uzasadnienie: cięższe ciało trudniej rozpędzić i trudniej zatrzymać. Hipoteza może okazać się błędna – po to robimy doświadczenie.'
  - icon: 🧰
    title: Potrzebne przyrządy
    text: 'Statyw z poprzeczką, miękka sprężyna, haczyk i 8 krążków po $50\ \text{g}$, stoper (może być w telefonie), linijka, kartka na tabelę wyników.'
  - icon: 🎛️
    title: Co zmieniamy, a co stałe
    text: 'Zmieniamy tylko **masę** ciężarka: $50$, $100$, $200$ i $400\ \text{g}$. Stałe zostają: ta sama sprężyna i podobne wychylenie, około $2$–$3\ \text{cm}$.'
  - icon: ⏱️
    title: Przebieg
    text: 'Odciągnij ciężarek w dół i puść. Gdy wraca do dolnego położenia, włącz stoper i odliczaj **10 pełnych drgań**. Pomiar powtórz trzy razy, oblicz średnią i podziel ją przez $10$ – to okres $T$.'
  - icon: 🦺
    title: Bezpieczeństwo
    text: 'Statyw postaw stabilnie, a ciężarki wieszaj nad stołem, nie nad stopami. Nie odciągaj ciężarka za mocno – może spaść z haczyka, a nadmiernie rozciągnięta sprężyna odkształci się na stałe.'
done: Rozumiem plan
```

Dlaczego mierzymy czas aż 10 drgań? Jedno drganie trwa tu mniej niż sekundę. Przy włączaniu i wyłączaniu stopera spóźniamy się nawet o $0{,}2\ \text{s}$ – przy jednym drganiu to błąd rzędu jednej trzeciej wyniku. Przy dziesięciu drganiach ten sam błąd dzieli się na dziesięć okresów.

Sprawdź teraz doświadczenie na modelu. Obok badanej sprężyny drga **wzorzec** – taka sama sprężyna z ciężarkiem $100\ \text{g}$.

```scene
model: fizyka/sprezyna-i-ciezarek
title: Okres drgań a masa ciężarka
caption: 'Przycisk „zmierz 10 drgań” uruchamia oba ciężarki i stoper. Wynik trafia do tabeli. Model: sprężyna 10 N/m, masa sprężyny pominięta, wychylenie na rysunku umowne.'
height: 460
params: { tryb: okres }
controls:
  - { id: masa, label: Masa ciężarka, type: slider, min: 50, max: 400, step: 50, value: 100, unit: g }
  - { id: wzorzec, label: Wzorzec 100 g, type: toggle, value: true }
steps:
  - title: Dwa takie same ciężarki
    text: 'Badany ciężarek ma tyle samo co wzorzec: $100\ \text{g}$. Kliknij „zmierz 10 drgań”. Oba ciężarki poruszają się równo, a stoper pokazuje $6{,}28\ \text{s}$. Okres: $T = 6{,}28\ \text{s} : 10 \approx 0{,}63\ \text{s}$.'
    focus: stoper
    state: { tryb: okres, masa: 100, wzorzec: true, tabela: "" }
  - title: Dwa razy cięższy
    text: 'Zmieniamy tylko masę – na $200\ \text{g}$. Zmierz 10 drgań. Badany ciężarek zostaje w tyle za wzorcem: jego okres jest **dłuższy**.'
    focus: ciezarek
    state: { tryb: okres, masa: 200, wzorzec: true, tabela: "100" }
  - title: Cztery razy cięższy
    text: 'Teraz $400\ \text{g}$. Ciężarek drga wyraźnie wolniej niż wzorzec. Porównaj okres z tabeli z okresem dla $100\ \text{g}$.'
    focus: ciezarek
    state: { tryb: okres, masa: 400, wzorzec: true, tabela: "100,200" }
  - title: Lżejszy od wzorca
    text: 'Ciężarek $50\ \text{g}$ wyprzedza wzorzec – drga szybciej, bo ma mniejszą masę.'
    focus: wzorzec
    state: { tryb: okres, masa: 50, wzorzec: true, tabela: "100,200,400" }
  - title: Wyniki w tabeli
    text: 'Tabela zbiera wszystkie pomiary. Okres rośnie razem z masą, ale wolniej niż masa: przy masie **cztery razy większej** ($400\ \text{g}$ zamiast $100\ \text{g}$) okres jest tylko **dwa razy dłuższy**.'
    focus: tabela
    state: { tryb: okres, masa: 400, wzorzec: false, tabela: "50,100,200,400" }
parts:
  - id: statyw
    name: Statyw
    text: Uchwyt obu sprężyn. Obie sprężyny są takie same – różnią się tylko masą ciężarka.
  - id: sprezyna
    name: Sprężyna
    text: 'Współczynnik sprężystości $10\ \frac{\text{N}}{\text{m}}$. W równowadze ciężarek $100\ \text{g}$ wydłuża ją o $10\ \text{cm}$.'
  - id: ciezarek
    name: Badany ciężarek
    text: 'Jego masę zmieniasz suwakiem. To jedyna rzecz, którą zmieniamy w tym doświadczeniu.'
  - id: wzorzec
    name: Wzorzec
    text: 'Taka sama sprężyna z ciężarkiem $100\ \text{g}$. Startuje razem z badanym, więc od razu widać, który drga szybciej.'
  - id: stoper
    name: Stoper
    text: 'Mierzy czas 10 pełnych drgań badanego ciężarka. Okres to ten czas podzielony przez $10$.'
  - id: tabela
    name: Tabela wyników
    text: 'Masa, czas 10 drgań i okres. Ponowny pomiar tej samej masy zastępuje stary wiersz.'
```

Przykładowe wyniki z prawdziwego doświadczenia (ta sama sprężyna, po trzy pomiary czasu 10 drgań):

| masa $m$ | $t_{10}$ – pomiar 1 | pomiar 2 | pomiar 3 | średnia | okres $T$ |
| --- | --- | --- | --- | --- | --- |
| $50\ \text{g}$ | $4{,}5\ \text{s}$ | $4{,}3\ \text{s}$ | $4{,}4\ \text{s}$ | $4{,}40\ \text{s}$ | $0{,}44\ \text{s}$ |
| $100\ \text{g}$ | $6{,}2\ \text{s}$ | $6{,}4\ \text{s}$ | $6{,}3\ \text{s}$ | $6{,}30\ \text{s}$ | $0{,}63\ \text{s}$ |
| $200\ \text{g}$ | $8{,}8\ \text{s}$ | $9{,}0\ \text{s}$ | $8{,}9\ \text{s}$ | $8{,}90\ \text{s}$ | $0{,}89\ \text{s}$ |
| $400\ \text{g}$ | $12{,}6\ \text{s}$ | $12{,}4\ \text{s}$ | $12{,}7\ \text{s}$ | $12{,}57\ \text{s}$ | $1{,}26\ \text{s}$ |

**Obserwacja:** im większa masa, tym dłuższy okres. Masa rośnie od $50\ \text{g}$ do $400\ \text{g}$, czyli osiem razy, a okres – niecałe trzy razy.

**Wniosek:** okres drgań ciężarka na sprężynie rośnie wraz z jego masą. Hipoteza się potwierdziła. Żeby okres wzrósł dwukrotnie, masę trzeba zwiększyć czterokrotnie.

```callout
kind: wskazowka
title: Co zrobić, gdy wynik wyjdzie inaczej?
text: |
  - **Ciężarek kołysze się na boki.** Drga wtedy także jak wahadło. Puść go dokładnie pionowo, bez bocznego pchnięcia.
  - **Trzy pomiary bardzo się różnią.** Licz drgania od „zera” w chwili włączenia stopera („zero, jeden, dwa…”), a nie od „jeden”. Pomyłka o jedno drganie zmienia wynik o cały okres.
  - **Okres dla najlżejszego ciężarka jest dłuższy niż w tabeli.** Drga także sama sprężyna. Przy lekkim ciężarku jej masa ma znaczenie – to czynnik, który w modelu pominęliśmy.
  - **Sprężyna po zdjęciu ciężarków jest dłuższa niż na początku.** Przekroczono granicę sprężystości. Pomiary trzeba powtórzyć z nową sprężyną.
```

## Dlaczego cięższy ciężarek drga wolniej?

Spójrz na siły. Gdy ciężarek jest wychylony o $x$ z położenia równowagi, sprężyna ciągnie go z powrotem siłą $k \cdot x$. W tym wzorze nie ma masy: ta sama sprężyna przy tym samym wychyleniu ciągnie tak samo mocno lekki i ciężki ciężarek.

Ta sama siła nadaje jednak cięższemu ciału mniejsze przyspieszenie, bo $a = \frac{F}{m}$. Cięższy ciężarek wolniej się rozpędza i wolniej hamuje, więc na pokonanie tej samej drogi tam i z powrotem potrzebuje więcej czasu.

Przy wahadle jest inaczej. Ciężarek wahadła wraca, bo ciągnie go siła ciężkości – a ona rośnie razem z masą. Większa siła i większa masa znoszą się, dlatego okres wahadła od masy nie zależy.

```callout
kind: ciekawostka
title: Okres drgań ciężarka na sprężynie
text: |
  Dokładne obliczenia dają wzór:

  $$
  T = 2\pi\sqrt{\frac{m}{k}}
  $$

  Masa jest pod pierwiastkiem – dlatego czterokrotnie cięższy ciężarek drga z okresem dwa razy dłuższym ($\sqrt{4} = 2$). Twardsza sprężyna (większe $k$) skraca okres. Tę zależność wykorzystano na stacji kosmicznej Skylab (1973): w stanie nieważkości waga łazienkowa nie działa, więc astronauci siadali na fotelu zamocowanym na sprężynach, a masę obliczano z okresu jego drgań.
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: sprężyna w pracowni'
prompt: 'Pod ciężarkiem $200\ \text{g}$ sprężyna wydłużyła się o $4\ \text{cm}$. a) Oblicz współczynnik sprężystości. b) O ile wydłuży się ta sprężyna pod ciężarkiem $500\ \text{g}$? Przyjmij $g = 10\ \frac{\text{N}}{\text{kg}}$.'
hint: 'W spoczynku siła sprężystości jest równa ciężarowi ciężarka. Wydłużenie zapisz w metrach.'
parts:
  - label: 'a) współczynnik sprężystości'
    task: 'k = \frac{F_s}{x}'
    idea: 'Siła sprężystości równoważy ciężar: $F_s = 0{,}2\ \text{kg} \cdot 10\ \frac{\text{N}}{\text{kg}} = 2\ \text{N}$, a wydłużenie to $0{,}04\ \text{m}$.'
    steps:
      - eq: 'k = \frac{2\ \text{N}}{0{,}04\ \text{m}}'
        op: 'Dzielimy'
    final: 'k = 50\ \tfrac{\text{N}}{\text{m}}'
  - label: 'b) wydłużenie pod ciężarkiem 500 g'
    task: 'x = \frac{F_s}{k}'
    idea: 'Ciężar ciężarka $500\ \text{g}$ to $5\ \text{N}$. Z prawa Hooke''a wydłużenie to siła podzielona przez współczynnik.'
    steps:
      - eq: 'x = \frac{5\ \text{N}}{50\ \frac{\text{N}}{\text{m}}} = 0{,}1\ \text{m}'
        op: 'Zamieniamy na centymetry'
    final: 'x = 0{,}1\ \text{m} = 10\ \text{cm}'
result: 'Współczynnik sprężystości wynosi $50\ \frac{\text{N}}{\text{m}}$, a pod ciężarkiem $500\ \text{g}$ sprężyna wydłuży się o $10\ \text{cm}$ – o ile nie przekroczymy granicy sprężystości.'
```

```reveal
title: 'Zadanie 2: przewidywanie okresu'
prompt: 'Ciężarek $100\ \text{g}$ na sprężynie wykonał 10 pełnych drgań w czasie $5{,}0\ \text{s}$. a) Oblicz okres drgań. b) Na tej samej sprężynie zawieszono ciężarek $400\ \text{g}$. Jaki okres drgań przewidujesz?'
hint: 'Skorzystaj z wniosku z doświadczenia: masa cztery razy większa – okres dwa razy dłuższy.'
parts:
  - label: 'a) okres dla 100 g'
    task: 'T = \frac{t_{10}}{10}'
    steps:
      - eq: 'T = \frac{5{,}0\ \text{s}}{10}'
        op: 'Dzielimy przez liczbę drgań'
    final: 'T = 0{,}50\ \text{s}'
  - label: 'b) okres dla 400 g'
    task: 'T_{400} = \ ?'
    idea: 'Masa wzrosła cztery razy, a sprężyna jest ta sama. Okres zależy od pierwiastka z masy, więc wzrośnie dwa razy.'
    steps:
      - eq: 'T_{400} = 2 \cdot 0{,}50\ \text{s}'
        op: 'Mnożymy'
        why: 'Ze wzoru $T = 2\pi\sqrt{\frac{m}{k}}$: gdy $m$ rośnie cztery razy, pierwiastek rośnie $\sqrt{4} = 2$ razy.'
    final: 'T_{400} = 1{,}0\ \text{s}'
result: 'Okres dla ciężarka $100\ \text{g}$ wynosi $0{,}50\ \text{s}$. Dla ciężarka $400\ \text{g}$ przewidujemy okres $1{,}0\ \text{s}$ – to dobra wartość do sprawdzenia pomiarem.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Pod siłą $1\ \text{N}$ sprężyna wydłuża się o $4\ \text{cm}$. O ile wydłuży się pod siłą $3\ \text{N}$, jeśli nie przekroczymy granicy sprężystości?'
    options:
      - text: '$12\ \text{cm}$'
        correct: true
        feedback: 'Tak. Siła wzrosła trzy razy, więc wydłużenie też: $3 \cdot 4\ \text{cm} = 12\ \text{cm}$.'
      - text: '$7\ \text{cm}$'
        feedback: 'To wynik dodawania $4 + 3$. Prawo Hooke''a mówi o proporcjonalności: trzy razy większa siła daje trzy razy większe wydłużenie.'
      - text: '$4\ \text{cm}$'
        feedback: 'Wydłużenie zależy od siły. Większa siła bardziej rozciąga sprężynę.'
  - question: 'Ten sam ciężarek wydłuża sprężynę A o $2\ \text{cm}$, a sprężynę B o $5\ \text{cm}$. Która sprężyna ma większy współczynnik sprężystości?'
    options:
      - text: 'A'
        correct: true
        feedback: 'Tak. Ta sama siła wydłuża ją mniej, więc jest twardsza: $k = \frac{F}{x}$ ma mniejszy mianownik.'
      - text: 'B'
        feedback: 'Sprężyna B wydłuża się bardziej, więc jest miększa i ma mniejsze $k$.'
      - text: 'obie mają taki sam'
        feedback: 'Gdyby miały taki sam współczynnik, ta sama siła wydłużałaby je jednakowo.'
  - question: 'Jaka jest jednostka współczynnika sprężystości $k$?'
    options:
      - text: '$\frac{\text{N}}{\text{m}}$'
        correct: true
        feedback: 'Tak. $k = \frac{F}{x}$, czyli niuton podzielony przez metr.'
      - text: '$\text{N} \cdot \text{m}$'
        feedback: 'Siłę dzielimy przez wydłużenie, a nie mnożymy.'
      - text: '$\frac{\text{kg}}{\text{m}}$'
        feedback: 'W liczniku jest siła (niuton), a nie masa.'
  - question: 'Ciężarek na sprężynie drga z okresem $0{,}8\ \text{s}$. Na tej samej sprężynie wieszamy cięższy ciężarek. Co się stanie z okresem?'
    options:
      - text: 'wzrośnie'
        correct: true
        feedback: 'Tak. Sprężyna ciągnie cięższy ciężarek tak samo mocno, ale nadaje mu mniejsze przyspieszenie – ruch jest wolniejszy.'
      - text: 'zmaleje'
        feedback: 'Większa masa trudniej się rozpędza, więc drgania są wolniejsze, a okres dłuższy.'
      - text: 'nie zmieni się, jak w wahadle'
        feedback: 'W wahadle siłę powrotu daje ciężar, który rośnie z masą. Tu siłę powrotu daje sprężyna – od masy nie zależy.'
  - question: 'Dlaczego mierzymy czas 10 drgań, a nie jednego?'
    options:
      - text: 'żeby zmniejszyć wpływ opóźnienia przy włączaniu i wyłączaniu stopera'
        correct: true
        feedback: 'Tak. Opóźnienie rzędu $0{,}2\ \text{s}$ rozkłada się na 10 okresów, więc okres wychodzi dokładniej.'
      - text: 'bo pierwsze drganie zawsze trwa dłużej'
        feedback: 'Okres nie zależy od numeru drgania. Chodzi o niedokładność włączania i wyłączania stopera.'
      - text: 'żeby ciężarek się rozgrzał'
        feedback: 'Temperatura ciężarka nie ma tu znaczenia. Chodzi o dokładność pomiaru czasu.'
```

## Podsumowanie

- Rozciągnięta albo ściśnięta sprężyna działa **siłą sprężystości** skierowaną przeciwnie do odkształcenia.
- **Prawo Hooke'a:** $F_s = k \cdot x$ – siła sprężystości jest wprost proporcjonalna do wydłużenia; wykres $F(x)$ to prosta przez zero. Prawo działa do granicy sprężystości.
- **Współczynnik sprężystości** $k$ (w $\frac{\text{N}}{\text{m}}$) wyznaczamy jako iloraz $\frac{F}{x}$ albo nachylenie prostej na wykresie $F(x)$.
- **Okres drgań ciężarka na sprężynie rośnie wraz z jego masą**: masa cztery razy większa – okres dwa razy dłuższy. Sprężyna ciągnie każdy ciężarek tak samo, ale cięższy wolniej się rozpędza.
- Okres mierzymy jako czas wielu drgań podzielony przez ich liczbę, a pomiar powtarzamy i uśredniamy.
