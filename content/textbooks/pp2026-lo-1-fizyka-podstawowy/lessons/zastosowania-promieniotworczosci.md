---
title: Promieniotwórczość w medycynie i technice
requirements: ["XI.8"]
minutes: 45
status: szkic
goals:
  - wymienisz przykłady zastosowań promieniotwórczości w medycynie i w technice,
  - wyjaśnisz, jak rodzaj promieniowania i czas połowicznego rozpadu decydują o wyborze izotopu,
  - odróżnisz napromienienie przedmiotu od jego skażenia substancją promieniotwórczą,
  - ocenisz korzyści i zagrożenia związane z wykorzystaniem izotopów promieniotwórczych.
keywords: [izotop promieniotwórczy, medycyna nuklearna, scyntygrafia, technet-99m, PET, jod-131, radioterapia, sterylizacja, czujnik dymu, grubościomierz, defektoskopia, datowanie]
---

```callout
kind: uwaga
title: Wymaganie fakultatywne
text: 'Ta lekcja realizuje wymaganie, o którego omówieniu i zakresie decyduje nauczyciel – zależnie od czasu i zainteresowań klasy.'
```

## Promieniowanie, które pomaga

Promieniowanie jądrowe kojarzy się z zagrożeniem – i słusznie, bo w dużych dawkach niszczy żywe komórki. Te same właściwości, które czynią je groźnym, czynią je też bardzo użytecznym. Promieniowanie przenika przez materię i potrafi zniszczyć wybrane komórki. Dzięki niemu da się też wykryć substancję promieniotwórczą nawet w ilości zbyt małej, żeby ją zważyć.

Dlatego izotopy promieniotwórcze pracują w szpitalach, fabrykach, laboratoriach, a nawet w sondach kosmicznych. W każdym z tych zastosowań trzeba dobrze dobrać izotop. Zobaczysz, że decydują o tym trzy pytania.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia znasz z poprzednich lekcji.
tabs:
  - label: Promieniowanie α, β, γ
    text: 'Cząstki $\alpha$ zatrzymuje kartka papieru, elektrony $\beta^-$ – kilka milimetrów aluminium, a fotony $\gamma$ osłabia dopiero gruba warstwa ołowiu.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-vi-3
    linkLabel: Jądro atomowe i promieniowanie jądrowe
  - label: Czas połowicznego rozpadu
    text: 'Czas, po którym rozpada się połowa jąder izotopu w próbce. Po dwóch takich czasach zostaje ćwierć.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/czas-polowicznego-rozpadu
    linkLabel: Czas połowicznego rozpadu
```

## Trzy pytania przy wyborze izotopu

```steps
title: Jak dobrać izotop do zadania?
steps:
  - icon: 🎯
    title: Jaki rodzaj promieniowania?
    text: 'Promieniowanie ma dotrzeć tam, gdzie jest potrzebne. Do prześwietlania przedmiotów i ciała potrzebne są przenikliwe fotony $\gamma$. Gdy promieniowanie ma zostać w małej objętości – w komorze czujnika albo w chorej tkance – lepsze są cząstki $\alpha$ lub $\beta$ o krótkim zasięgu.'
  - icon: ⏳
    title: Jaki czas połowicznego rozpadu?
    text: 'W badaniu lekarskim izotop powinien działać tylko kilka godzin, a potem szybko zniknąć z organizmu. Źródło w urządzeniu technicznym powinno za to działać latami – potrzebny jest izotop o długim czasie połowicznego rozpadu.'
  - icon: 🧪
    title: Gdzie trafi w organizmie albo w materiale?
    text: 'Atom izotopu promieniotwórczego zachowuje się chemicznie tak samo jak atomy trwałych izotopów tego pierwiastka. Jod gromadzi się w tarczycy, a cząsteczka podobna do glukozy – w komórkach, które zużywają dużo energii. Dzięki temu promieniowanie trafia tam, gdzie trzeba.'
done: Rozumiem
```

Przypomnij sobie, jak różne rodzaje promieniowania przechodzą przez materię. To podstawa każdego zastosowania.

```scene
model: fizyka/przenikliwosc-promieniowania
title: Zasięg promieniowania a zastosowania
caption: 'Każda kreska to tor grupy cząstek – kończy się tam, gdzie zostały pochłonięte. Rysunek nie zachowuje skali.'
height: 440
params: { tryb: oslony }
controls:
  - { id: papier, label: Kartka papieru, type: toggle, value: true }
  - { id: aluminium, label: Blacha aluminiowa, type: toggle, value: true }
  - { id: olow, label: Grubość ołowiu, type: slider, min: 0, max: 5, step: 0.5, value: 0, unit: cm }
steps:
  - title: α – w czujniku dymu
    text: 'Cząstki $\alpha$ zatrzymuje już kartka papieru. Źródło $\alpha$ zamknięte w metalowej obudowie czujnika dymu jonizuje powietrze w środku, a na zewnątrz jego promieniowanie się nie wydostaje.'
    focus: alfa
    state: { tryb: oslony, papier: true, aluminium: false, olow: 0, wiazka: alfa }
  - title: β – w grubościomierzu
    text: 'Elektrony $\beta^-$ przechodzą przez papier, ale grzęzną w kilku milimetrach aluminium. Im grubsza folia albo papier, tym mniej elektronów przez nie przechodzi. Licznik umieszczony za taśmą folii pozwala więc mierzyć jej grubość.'
    focus: beta
    state: { tryb: oslony, papier: true, aluminium: true, olow: 0, wiazka: beta }
  - title: γ – w diagnostyce i defektoskopii
    text: 'Fotony $\gamma$ przechodzą przez aluminium i częściowo przez ołów. Wydostają się z wnętrza ciała do kamery w szpitalu i prześwietlają grube stalowe spoiny. Osłabia je dopiero gruba warstwa ołowiu lub betonu.'
    focus: gamma
    state: { tryb: oslony, papier: true, aluminium: true, olow: 2, wiazka: gamma }
parts:
  - id: zrodlo
    name: Źródło
    text: 'W tej scenie wysyła wszystkie trzy rodzaje promieniowania, żeby dało się je porównać. Prawdziwe źródła zwykle wysyłają jeden rodzaj (często z dodatkiem $\gamma$).'
  - id: alfa
    name: Promieniowanie α
    text: 'Bardzo silnie jonizuje, ale ma zasięg kilku centymetrów w powietrzu. Dobre tam, gdzie promieniowanie ma zostać w małej objętości.'
  - id: beta
    name: Promieniowanie β⁻
    text: 'Przechodzi przez cienkie warstwy, ale zatrzymuje się w grubszych. Dobre do pomiaru grubości.'
  - id: gamma
    name: Promieniowanie γ
    text: 'Najbardziej przenikliwe. Dobre do prześwietlania i do badań, w których promieniowanie musi wyjść z ciała.'
  - id: papier
    name: Papier
    text: 'Zatrzymuje cząstki $\alpha$.'
  - id: aluminium
    name: Aluminium
    text: 'Zatrzymuje elektrony $\beta^-$.'
  - id: olow
    name: Ołów
    text: 'Osłabia promieniowanie $\gamma$ – tym bardziej, im grubsza warstwa.'
  - id: licznik
    name: Licznik
    text: 'Pokazuje, jaka część każdej wiązki dociera za osłony.'
```

## Medycyna

**Badania obrazowe.** Najczęściej używanym izotopem w medycynie nuklearnej jest **technet-99m**. Wysyła fotony $\gamma$, które łatwo wychodzą z ciała, a jego czas połowicznego rozpadu wynosi tylko 6 godzin. Pacjent dostaje lek z technetem, który gromadzi się w badanym narządzie – w kościach, sercu albo tarczycy. Kamera wykrywająca fotony $\gamma$ pokazuje, gdzie izotop się zebrał. To badanie nazywa się **scyntygrafią**.

**PET.** W tomografii PET pacjent dostaje cząsteczkę podobną do glukozy, w której jest atom **fluoru-18** ($T_{1/2} = 110$ min). Najwięcej takiej „glukozy” pobierają komórki, które intensywnie pracują – na przykład komórki nowotworu. Fluor-18 rozpada się, wysyłając pozyton – cząstkę o masie elektronu, ale o ładunku dodatnim. Pozyton po chwili spotyka elektron i oba zamieniają się w dwa fotony $\gamma$ lecące w przeciwne strony. Pierścień detektorów wokół pacjenta rejestruje te pary i odtwarza miejsce, z którego wyleciały.

**Leczenie tarczycy.** Tarczyca gromadzi jod. Gdy pacjent połknie kapsułkę z **jodem-131**, izotop trafia przede wszystkim do tarczycy. Elektrony $\beta^-$ mają w tkance zasięg do około dwóch milimetrów, więc niszczą chore komórki tarczycy, a dalsze narządy oszczędzają. Tak leczy się nadczynność tarczycy i niektóre jej nowotwory.

**Radioterapia.** W leczeniu nowotworów promieniowanie niszczy komórki guza. Dawniej używano do tego źródeł kobaltu-60. Dziś najczęściej promieniowanie wytwarza akcelerator – urządzenie elektryczne, które działa tylko po włączeniu. W **brachyterapii** małe źródło (np. iryd-192) umieszcza się na krótko tuż przy guzie, żeby zdrowe tkanki dostały jak najmniej.

**Sterylizacja.** Strzykawki, opatrunki i rękawiczki sterylizuje się w zamkniętych opakowaniach promieniowaniem $\gamma$ kobaltu-60 albo wiązką elektronów. Promieniowanie zabija bakterie i wirusy także wewnątrz opakowania, bez podgrzewania.

Porównaj, jak szybko znikają izotopy diagnostyczne i lecznicze.

```scene
model: fizyka/polowiczny-rozpad
title: Technet-99m i jod-131
caption: 'Każda kropka to jedno jądro. Oś czasu ma podziałkę dobraną do izotopu: 6 h dla technetu-99m, 8 dni dla jodu-131.'
height: 470
markers: false
params: { izotop: technet-99m, liczba: 400, proba: 1 }
controls:
  - id: izotop
    label: Izotop
    type: choice
    value: technet-99m
    options:
      - { value: fluor-18, label: fluor-18 }
      - { value: technet-99m, label: technet-99m }
      - { value: jod-131, label: jod-131 }
steps:
  - title: Technet-99m w badaniu
    text: 'Badanie trwa kilka godzin. Po dobie, czyli po czterech czasach połowicznego rozpadu, zostaje mniej więcej jedna szesnasta technetu. Izotop sam szybko zanika, a część wydala się z organizmu. Kliknij „start”.'
    focus: zegar
    state: { izotop: technet-99m, liczba: 400, proba: 1, czas: 0 }
  - title: Fluor-18 – jeszcze szybciej
    text: 'Fluor-18 ma czas połowicznego rozpadu poniżej dwóch godzin. Dlatego wytwarza się go w cyklotronie niedaleko szpitala i od razu przewozi do pracowni PET.'
    focus: zegar
    state: { izotop: fluor-18, liczba: 400, proba: 1, czas: 0 }
  - title: Jod-131 w leczeniu
    text: 'Jod-131 rozpada się wolniej – połowa znika dopiero po 8 dniach. Leczenie wymaga, żeby izotop działał na tarczycę przez kilka tygodni.'
    focus: krzywa
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 0 }
parts:
  - id: jadra
    name: Jądra nierozpadnięte
    text: 'Jądra, które jeszcze mogą wysłać promieniowanie.'
  - id: rozpadniete
    name: Jądra po rozpadzie
    text: 'Produkty rozpadu – w przypadku technetu-99m to trwalszy technet-99.'
  - id: krzywa
    name: Krzywa rozpadu
    text: 'W każdym czasie połowicznego rozpadu liczba jąder maleje o połowę.'
  - id: zegar
    name: Zegar
    text: 'Czas od podania izotopu.'
```

## Technika i nauka

```steps
title: Izotopy w technice i nauce
steps:
  - icon: 🔥
    title: Czujnik dymu
    text: 'W czujnikach jonizacyjnych jest odrobina **ameryku-241** ($T_{1/2} = 432$ lata). Jego cząstki $\alpha$ jonizują powietrze w komorze między dwiema elektrodami i płynie słaby prąd. Dym wiąże jony, prąd spada, a czujnik włącza alarm. Wiele nowszych czujników działa na innej zasadzie – optycznie, bez izotopu.'
  - icon: 📏
    title: Grubościomierz
    text: 'W fabrykach papieru, folii i blachy taśma przesuwa się między źródłem $\beta$ a licznikiem. Gdy taśma robi się grubsza, licznik rejestruje mniej elektronów, a maszyna od razu koryguje docisk walców.'
  - icon: 🔩
    title: Defektoskopia
    text: 'Spoiny rurociągów i odlewy prześwietla się fotonami $\gamma$ z irydu-192 albo kobaltu-60. Pęknięcie lub pęcherz w metalu przepuszcza więcej promieniowania i widać je na zdjęciu.'
  - icon: 🦴
    title: Datowanie
    text: 'Węgiel-14 pozwala ustalić wiek szczątków organizmów do ok. $50\ 000$ lat, a izotopy uranu i potasu – wiek skał. Tak wiemy, że Ziemia ma około $4{,}5$ mld lat.'
  - icon: 🛰️
    title: Prąd w kosmosie
    text: 'Daleko od Słońca baterie słoneczne nie wystarczą. Sondy Voyager (wystrzelone w 1977 roku) i łaziki Curiosity i Perseverance na Marsie zasila ciepło z rozpadu plutonu-238 ($T_{1/2} \approx 88$ lat), zamieniane na prąd.'
  - icon: 💧
    title: Znaczniki
    text: 'Niewielka ilość izotopu dodana do wody albo gazu pozwala z zewnątrz śledzić, którędy płynie ta woda albo ten gaz – na przykład znaleźć przeciek w zakopanej rurze albo zbadać, jak szybko płyną wody podziemne.'
done: Rozumiem
```

Do zastosowań promieniotwórczości należy też energetyka jądrowa. Jej zasadę działania poznasz w lekcji [o elektrowniach jądrowych](/lekcja/pp2026-lo-1-fizyka-podstawowy/t-vi-6).

## Napromieniony to nie znaczy promieniotwórczy

```callout
kind: zapamietaj
title: Napromienienie a skażenie
text: |
  - **Napromienienie** – przedmiot znalazł się na drodze promieniowania. Strzykawka sterylizowana promieniowaniem $\gamma$ albo przyprawy, które napromieniono, żeby zabić bakterie, **nie stają się promieniotwórcze**. Promieniowanie przez nie przechodzi albo zostaje pochłonięte, ale nie zmienia ich jąder w nietrwałe.
  - **Skażenie** – substancja promieniotwórcza dostała się na przedmiot albo do jego wnętrza. Taki przedmiot sam wysyła promieniowanie, dopóki substancji nie usuniemy albo dopóki się nie rozpadnie.
```

Korzystanie z izotopów zawsze wymaga ostrożności. Źródła przechowuje się w osłonach, a osoby, które z nimi pracują, skracają czas pracy przy źródle, zachowują odległość, używają osłon i noszą dawkomierze. W medycynie lekarz dobiera badanie i dawkę tak, żeby korzyść dla zdrowia pacjenta była większa niż ryzyko. Dawka w typowym badaniu izotopowym jest porównywalna z dawką, którą każdy otrzymuje z naturalnego tła promieniowania w ciągu kilku miesięcy lub kilku lat.

## Poćwicz

```match
title: Dopasuj zastosowanie do izotopu
pairs:
  - { left: obrazowanie kości i serca (scyntygrafia), right: 'technet-99m – fotony γ, 6 h' }
  - { left: leczenie nadczynności tarczycy, right: 'jod-131 – elektrony β⁻, 8 dni' }
  - { left: czujnik dymu, right: 'ameryk-241 – cząstki α, 432 lata' }
  - { left: wiek kości sprzed 10 000 lat, right: 'węgiel-14 – 5730 lat' }
  - { left: zasilanie sondy kosmicznej, right: 'pluton-238 – ciepło rozpadu, ok. 88 lat' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego w diagnostyce obrazowej używa się izotopów wysyłających fotony γ?'
    options:
      - text: 'bo fotony γ wychodzą z ciała i docierają do kamery'
        correct: true
        feedback: 'Tak. Promieniowanie musi przejść przez tkanki, żeby dało się je zarejestrować na zewnątrz.'
      - text: 'bo fotony γ najsilniej niszczą chore komórki'
        feedback: 'W diagnostyce nie chodzi o niszczenie komórek, tylko o to, żeby promieniowanie wyszło z ciała.'
      - text: 'bo fotony γ zatrzymuje skóra'
        feedback: 'Skóra zatrzymuje cząstki α. Fotony γ przechodzą przez ciało.'
  - question: 'Dlaczego izotop do badania lekarskiego powinien mieć krótki czas połowicznego rozpadu?'
    options:
      - text: 'żeby szybko zniknął z organizmu i pacjent dostał jak najmniejszą dawkę'
        correct: true
        feedback: 'Tak. Po dobie zostaje mniej więcej jedna szesnasta technetu-99m.'
      - text: 'żeby badanie trwało kilka lat'
        feedback: 'Badanie trwa kilka godzin. Długi czas połowicznego rozpadu oznaczałby niepotrzebne napromienianie pacjenta.'
      - text: 'bo izotopy o krótkim czasie połowicznego rozpadu nie wysyłają promieniowania'
        feedback: 'Wysyłają – i to intensywnie. Za to szybko się rozpadają.'
  - question: 'Dlaczego w czujniku dymu wystarcza źródło promieniowania α?'
    options:
      - text: 'bo α silnie jonizuje powietrze w komorze, a obudowa całkowicie je zatrzymuje'
        correct: true
        feedback: 'Tak. Krótki zasięg cząstek α to tutaj zaleta.'
      - text: 'bo α przechodzi przez ściany i wykrywa dym w całym pokoju'
        feedback: 'Cząstki α nie przejdą nawet przez kartkę papieru. Dym musi wpaść do komory czujnika.'
      - text: 'bo α to fala elektromagnetyczna'
        feedback: 'Cząstki α to jądra helu, a nie fala elektromagnetyczna.'
  - question: 'Strzykawki wysterylizowano promieniowaniem γ. Czy są promieniotwórcze?'
    options:
      - text: 'nie – zostały napromienione, a nie skażone'
        correct: true
        feedback: 'Tak. Promieniowanie γ nie zmienia jąder materiału strzykawki w nietrwałe.'
      - text: 'tak – przez kilka dni po sterylizacji'
        feedback: 'Napromienienie nie zostawia w przedmiocie substancji promieniotwórczej.'
      - text: 'tak – na zawsze'
        feedback: 'Przedmiot staje się źródłem promieniowania tylko wtedy, gdy zostanie skażony substancją promieniotwórczą.'
  - question: 'Którego izotopu użyjesz do ustalenia wieku drewnianej belki z wczesnośredniowiecznego grodu?'
    options:
      - text: 'węgla-14'
        correct: true
        feedback: 'Tak. Drewno pochodzi z żywego organizmu, a wiek około tysiąca lat mieści się w zakresie metody radiowęglowej.'
      - text: 'technetu-99m'
        feedback: 'Technet-99m rozpada się w ciągu godzin i nie występuje w drewnie.'
      - text: 'uranu-238'
        feedback: 'Uranem datuje się skały sprzed milionów i miliardów lat, a nie drewno.'
```

## Podsumowanie

- Izotop dobiera się według trzech cech: **rodzaju promieniowania** (zasięg), **czasu połowicznego rozpadu** (jak długo ma działać) i **zachowania chemicznego** (gdzie się gromadzi).
- **Medycyna:** diagnostyka obrazowa (technet-99m, fluor-18 w PET), leczenie tarczycy jodem-131, radioterapia i brachyterapia, sterylizacja sprzętu promieniowaniem $\gamma$.
- **Technika i nauka:** czujniki dymu (ameryk-241), grubościomierze ($\beta$), defektoskopia ($\gamma$), datowanie (węgiel-14, uran), zasilanie sond kosmicznych (pluton-238), znaczniki przepływu.
- **Napromieniony** przedmiot nie staje się promieniotwórczy; **skażony** – tak, dopóki substancja promieniotwórcza na nim jest.
- Korzystanie z izotopów wymaga ochrony radiologicznej; w medycynie korzyść z badania lub leczenia musi przewyższać ryzyko.
