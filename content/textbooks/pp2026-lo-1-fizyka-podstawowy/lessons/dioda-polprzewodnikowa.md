---
title: "Dioda półprzewodnikowa: zawór dla prądu, prostownik i źródło światła"
requirements: ["VII.8", "VII.9.c"]
minutes: 45
status: szkic
goals:
  - opiszesz diodę jako element, który przewodzi prąd tylko w jednym kierunku, i wyjaśnisz to budową złącza p–n,
  - rozpoznasz kierunek przewodzenia i kierunek zaporowy w schemacie i na prawdziwej diodzie,
  - wyjaśnisz, jak dioda prostuje prąd przemienny,
  - opiszesz diodę świecącą (LED) jako źródło światła i pokażesz jej działanie w doświadczeniu.
keywords: [dioda, złącze p–n, półprzewodnik typu n, półprzewodnik typu p, kierunek przewodzenia, kierunek zaporowy, prostownik, mostek Graetza, LED]
---

## Prąd tylko w jedną stronę

Z gniazdka płynie prąd przemienny: zmienia kierunek sto razy na sekundę. Akumulator telefonu trzeba jednak ładować prądem, który płynie zawsze w tę samą stronę. W każdej ładowarce jest więc element, który przepuszcza prąd tylko w jednym kierunku – **dioda**.

Do tej samej rodziny należą diody świecące, czyli LED-y. Świecą w latarkach, lampach ulicznych, sygnalizatorach i ekranach. W tej lekcji zobaczysz, co dzieje się wewnątrz diody i skąd bierze się jej światło.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pojęcia przydadzą się w tej lekcji.
tabs:
  - label: Półprzewodnik i dziura
    text: 'W półprzewodniku prąd niosą elektrony swobodne i dziury – puste miejsca po elektronach w wiązaniach, które przesuwają się jak ładunki dodatnie.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/opor-metali-i-polprzewodnikow
    linkLabel: Metale i półprzewodniki
  - label: Dioda w szkole podstawowej
    text: 'Wykres $I(U)$ diody LED: do pewnego napięcia prąd prawie nie płynie, potem rośnie bardzo szybko. Po zamianie biegunów prąd nie płynie wcale.'
    link: /lekcja/pp2025-sp-8-fizyka/t-4-p1-1
    linkLabel: Opornik, żarówka i dioda (kl. VIII)
```

## Złącze p–n

Do kryształu krzemu można dodać śladowe ilości innych pierwiastków – **domieszki**. Domieszka fosforu daje dodatkowe swobodne elektrony: powstaje **półprzewodnik typu n** (od „negatywny”). Domieszka boru daje dodatkowe dziury: powstaje **półprzewodnik typu p** (od „pozytywny”).

Dioda to jeden kryształ, w którym obszar typu p styka się z obszarem typu n. Granicę między nimi nazywamy **złączem p–n**. Wyprowadzenie od strony p to **anoda**, od strony n – **katoda**.

```scene
model: fizyka/dioda-i-prostownik
title: Dioda w obwodzie
caption: 'Bateria 4,5 V, opornik ochronny 220 Ω, dioda LED i amperomierz. Kliknij diodę, żeby ją odwrócić. Okienko pokazuje złącze p–n w umownym powiększeniu.'
height: 470
params: { tryb: kierunek }
controls:
  - id: kierunek
    label: Kierunek diody
    type: choice
    value: przewodzenie
    options:
      - { value: przewodzenie, label: przewodzenia }
      - { value: zaporowo, label: zaporowy }
  - id: led
    label: Dioda
    type: choice
    value: czerwona
    options:
      - { value: czerwona, label: czerwona }
      - { value: niebieska, label: niebieska }
steps:
  - title: Dioda świeci
    text: 'Anoda diody (dłuższa nóżka) jest od strony bieguna „+” baterii, a katoda – od strony „−”. Dioda świeci, a amperomierz pokazuje $11{,}4\ \text{mA}$. To **kierunek przewodzenia**.'
    focus: dioda
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
  - title: Spotkania na granicy
    text: 'W okienku dziury z obszaru p i elektrony z obszaru n płyną ku granicy. Tam spotykają się parami: elektron wpada w dziurę i oba nośniki znikają. Na ich miejsce z obwodu dopływają nowe – płynie prąd.'
    focus: zlacze
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
  - title: Skąd światło?
    text: 'Elektron, który wpada w dziurę, oddaje porcję energii. W diodzie świecącej ta energia wylatuje jako **foton** – stąd błyski przy granicy. Barwa światła zależy od materiału diody.'
    focus: obszar-n
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
  - title: Odwracamy diodę
    text: 'Teraz anoda łączy się z biegunem „−”. Bateria odciąga dziury i elektrony **od** granicy. Przy złączu zostaje pas bez swobodnych nośników – **warstwa zaporowa**. Prąd nie płynie: $0{,}0\ \text{mA}$, a całe napięcie baterii jest na diodzie.'
    focus: warstwa-zaporowa
    state: { tryb: kierunek, kierunek: zaporowo, led: czerwona, zlacze: true }
  - title: Niebieska dioda
    text: 'Dioda niebieska potrzebuje do świecenia około $3{,}0\ \text{V}$, a czerwona około $2{,}0\ \text{V}$. Niebieskie fotony niosą więcej energii, więc każdy elektron musi jej dostać więcej. Przy tej samej baterii prąd jest mniejszy: $6{,}8\ \text{mA}$.'
    focus: dioda
    state: { tryb: kierunek, kierunek: przewodzenie, led: niebieska, zlacze: true }
  - title: Twoja kolej
    text: 'Odwracaj diodę kliknięciem i obserwuj amperomierz i okienko złącza. W którym kierunku warstwa zaporowa się poszerza?'
    state: { tryb: kierunek, kierunek: przewodzenie, led: czerwona, zlacze: true }
parts:
  - id: bateria
    name: Bateria
    text: 'Płaska bateria $4{,}5\ \text{V}$. Biegun „+” jest u góry.'
  - id: opornik
    name: Opornik ochronny
    text: 'Ogranicza prąd diody. Bez niego prąd w kierunku przewodzenia rośnie tak szybko, że dioda się przepala.'
  - id: dioda
    name: Dioda LED
    text: 'Dłuższa nóżka to anoda (A), krótsza – katoda (K). Obok symbol diody: trójkąt wskazuje kierunek przewodzenia, kreska oznacza katodę.'
  - id: amperomierz
    name: Amperomierz
    text: 'Pokazuje prąd w miliamperach. W kierunku zaporowym – zero.'
  - id: zlacze
    name: Złącze p–n
    text: 'Granica między obszarem typu p a obszarem typu n. To tu rozstrzyga się, czy prąd popłynie.'
  - id: obszar-p
    name: Obszar typu p
    text: 'Krzem z domieszką, która daje nadmiar dziur. Od tej strony jest anoda.'
  - id: obszar-n
    name: Obszar typu n
    text: 'Krzem z domieszką, która daje nadmiar swobodnych elektronów. Od tej strony jest katoda.'
  - id: warstwa-zaporowa
    name: Warstwa zaporowa
    text: 'Pas przy złączu bez swobodnych nośników. W kierunku zaporowym poszerza się i nie przepuszcza prądu.'
```

```callout
kind: definicja
title: Dioda półprzewodnikowa
text: |
  **Dioda** to element ze złączem p–n, który przewodzi prąd tylko w jednym kierunku.

  - **Kierunek przewodzenia:** anoda (p) połączona z „+”, katoda (n) z „−”. Nośniki płyną ku złączu i łączą się tam w pary – **rekombinują**. Prąd płynie, gdy napięcie na diodzie przekroczy **napięcie progowe** (krzem: ok. $0{,}6$–$0{,}7\ \text{V}$, diody świecące: ok. $1{,}8$–$3{,}3\ \text{V}$, zależnie od barwy).
  - **Kierunek zaporowy:** bieguny zamienione. Nośniki odsuwają się od złącza, warstwa zaporowa się poszerza i prąd praktycznie nie płynie.

  W symbolu diody trójkąt pokazuje kierunek prądu umownego (od „+” do „−”), a kreska oznacza katodę.
```

Powyżej napięcia progowego prąd diody rośnie bardzo szybko nawet przy małym wzroście napięcia. Dlatego diodę świecącą zawsze łączymy szeregowo z **opornikiem ochronnym**: to on ustala, jaki prąd popłynie.

```derivation
title: Przykład – dobór opornika ochronnego
task: 'U_{bat} = 4{,}5\ \text{V}, \quad U_{LED} = 2{,}0\ \text{V}, \quad I = 10\ \text{mA}, \quad R = \ ?'
idea: 'Na diodzie świecącej jest prawie stałe napięcie $2{,}0\ \text{V}$. Reszta napięcia baterii przypada na opornik, a przez opornik i diodę płynie ten sam prąd.'
steps:
  - eq: 'U_R = 4{,}5\ \text{V} - 2{,}0\ \text{V} = 2{,}5\ \text{V}'
    op: 'Prawo Ohma dla opornika'
    why: 'Opornik i dioda są połączone szeregowo, więc płynie przez nie ten sam prąd $10\ \text{mA}$. Napięcie na oporniku już znamy – to reszta napięcia baterii.'
  - eq: 'R = \frac{U_R}{I} = \frac{2{,}5\ \text{V}}{0{,}01\ \text{A}}'
    op: 'Dzielimy'
final: 'R = 250\ \Omega'
result: 'Potrzebny jest opornik około $250\ \Omega$. Przy oporniku $220\ \Omega$ prąd będzie nieco większy ($11{,}4\ \text{mA}$) – nadal bezpieczny dla typowej diody, która znosi około $20\ \text{mA}$.'
```

## Prostownik: z prądu przemiennego stały

Prąd przemienny co pół okresu zmienia kierunek. Wystarczy wstawić w obwód diodę: przepuści tylko te połówki, w których prąd płynie w kierunku przewodzenia. Taki układ to **prostownik**.

```scene
model: fizyka/dioda-i-prostownik
title: Prostownik krok po kroku
caption: 'Źródło napięcia przemiennego „6 V ~” (amplituda 8,5 V) i odbiornik 100 Ω. Na wykresie cienka linia to napięcie źródła, gruba – napięcie na odbiorniku. Przebieg jest zwolniony: w sieci jeden okres trwa 1/50 sekundy.'
height: 470
params: { tryb: prostownik }
controls:
  - id: uklad
    label: Układ
    type: choice
    value: jedna-dioda
    options:
      - { value: bez-diody, label: bez diody }
      - { value: jedna-dioda, label: jedna dioda }
      - { value: mostek, label: mostek }
      - { value: dwie-led, label: dwie diody LED }
  - { id: kondensator, label: Kondensator, type: toggle, value: false }
steps:
  - title: Bez diody
    text: 'Odbiornik połączony wprost ze źródłem. Napięcie na nim zmienia się jak sinusoida, a elektrony w przewodach co pół okresu zawracają. Prąd płynie raz w jedną, raz w drugą stronę.'
    focus: wykres
    state: { tryb: prostownik, uklad: bez-diody, kondensator: false }
  - title: Jedna dioda
    text: 'Wstawiamy diodę. W dodatniej połówce przewodzi, w ujemnej – blokuje. Na odbiorniku zostają same „garby” jednego znaku: prąd płynie zawsze w tę samą stronę, ale z przerwami. To **prostownik jednopołówkowy**.'
    focus: wyjscie
    state: { tryb: prostownik, uklad: jedna-dioda, kondensator: false }
  - title: Mostek z czterech diod
    text: 'Cztery diody połączone w **mostek Graetza**. W dodatniej połówce przewodzą D1 i D4, w ujemnej – D2 i D3. Obie drogi prowadzą prąd przez odbiornik w tę samą stronę, więc wykorzystujemy obie połówki. To **prostownik dwupołówkowy**.'
    focus: mostek
    state: { tryb: prostownik, uklad: mostek, kondensator: false }
  - title: Wygładzanie
    text: 'Równolegle do odbiornika dołączamy kondensator. Ładuje się na szczytach, a gdy napięcie z mostka spada, sam zasila odbiornik. Napięcie jest teraz prawie stałe – zostały tylko małe wahania.'
    focus: kondensator
    state: { tryb: prostownik, uklad: mostek, kondensator: true }
  - title: Dwie diody świecące
    text: 'Czerwona i zielona dioda są połączone przeciwnie, a źródło daje tu bardzo wolny prąd przemienny, który zmienia kierunek co pół sekundy (w sieci – sto razy na sekundę). Każda dioda świeci tylko w swojej połówce okresu – świecą na zmianę.'
    focus: dioda
    state: { tryb: prostownik, uklad: dwie-led, kondensator: false }
parts:
  - id: zrodlo
    name: Źródło napięcia przemiennego
    text: 'Napięcie zmienia znak co pół okresu. W gniazdku dzieje się to sto razy na sekundę.'
  - id: dioda
    name: Dioda
    text: 'Przepuszcza prąd tylko w kierunku przewodzenia. Gdy przewodzi, napięcie na niej wynosi ok. $0{,}7\ \text{V}$.'
  - id: mostek
    name: Mostek Graetza
    text: 'Cztery diody. W każdej połówce okresu przewodzą dwie z nich – zawsze tak, żeby prąd przez odbiornik płynął w tę samą stronę.'
  - id: opornik
    name: Odbiornik
    text: 'Opornik $100\ \Omega$ w miejscu urządzenia, które zasilamy.'
  - id: kondensator
    name: Kondensator
    text: 'Gromadzi ładunek, gdy napięcie jest wysokie, i oddaje go, gdy spada. Wygładza napięcie wyprostowane.'
  - id: wykres
    name: Wykres napięć
    text: 'Trzy okresy napięcia źródła i napięcia na odbiorniku.'
  - id: wejscie
    name: Napięcie źródła
    text: 'Sinusoida o amplitudzie $8{,}5\ \text{V}$.'
  - id: wyjscie
    name: Napięcie na odbiorniku
    text: 'Po wyprostowaniu ma zawsze ten sam znak.'
```

```callout
kind: zapamietaj
title: Prostownik
text: 'Prostownik zamienia prąd przemienny w prąd płynący zawsze w jednym kierunku. Jedna dioda wycina połówki jednego znaku (prostownik jednopołówkowy). Mostek z czterech diod odwraca je i wykorzystuje obie połówki (prostownik dwupołówkowy). Kondensator wygładza wyprostowane napięcie. Prostowniki są w zasilaczach i ładowarkach.'
```

## Dioda, która świeci

W zwykłej diodzie krzemowej energia oddawana przy spotkaniu elektronu z dziurą zamienia się głównie w drgania kryształu, czyli w ciepło. W **diodzie świecącej (LED)** dobrano takie materiały, że ta energia wylatuje jako foton.

Energia fotonu zależy od materiału diody, a od niej – barwa światła. Diody czerwone wykonuje się z innych związków niż niebieskie. Dioda niebieska wymaga większego napięcia, bo każdy elektron musi przekazać fotonowi więcej energii. Białe diody to najczęściej diody niebieskie pokryte warstwą luminoforu, który zamienia część niebieskiego światła na żółte – razem oko widzi biel.

Dioda świecąca zamienia na światło znacznie większą część energii elektrycznej niż żarówka. Żarówkę o mocy $60\ \text{W}$ zastępuje dioda o mocy około $8$–$10\ \text{W}$. Żarówka większość pobranej energii oddaje jako ciepło.

## Pokaz: dioda jako zawór i źródło światła

```steps
title: Plan pokazu
steps:
  - icon: ❓
    title: Problem
    text: 'Czy dioda przewodzi prąd w obu kierunkach? Jak zachowają się dwie diody świecące zasilane prądem stałym, a jak – przemiennym?'
  - icon: 💡
    title: Hipoteza
    text: 'Dioda przewodzi tylko w jednym kierunku. Przy prądzie przemiennym dwie diody połączone przeciwnie będą świecić na zmianę.'
  - icon: 🧰
    title: Potrzebne przyrządy
    text: 'Bateria $4{,}5\ \text{V}$, dwie diody świecące (czerwona i zielona), opornik $330\ \Omega$, przewody z krokodylkami. Do części z prądem przemiennym: szkolny generator funkcyjny ustawiony na ok. $1\ \text{Hz}$ i kilka woltów albo ręczna prądnica kręcona powoli.'
  - icon: 🦺
    title: Bezpieczeństwo
    text: 'Pracuj tylko z baterią, prądnicą albo szkolnym zasilaczem niskiego napięcia – nigdy z gniazdkiem $230\ \text{V}$. Diodę zawsze łącz z opornikiem. Nie patrz z bliska wprost w jasno świecącą diodę.'
  - icon: ▶️
    title: Przebieg
    text: '1) Połącz baterię, opornik i diodę czerwoną; potem odwróć diodę. 2) Połącz obie diody równolegle, ale przeciwnie (anoda jednej z katodą drugiej), i dołącz je przez opornik do baterii; potem zamień bieguny baterii. 3) Zasil ten sam układ z generatora albo prądnicy.'
  - icon: 👀
    title: Obserwacje
    text: '1) Dioda świeci tylko w jednym ustawieniu. 2) Z baterią świeci jedna dioda, po zamianie biegunów – druga. 3) Przy prądzie przemiennym diody świecą na zmianę, w rytmie zmian kierunku prądu.'
  - icon: ✅
    title: Wniosek
    text: 'Dioda przewodzi prąd tylko w jednym kierunku, więc może rozdzielać połówki prądu przemiennego – na tym polega prostownik. Dioda świecąca zamienia energię elektryczną w światło.'
done: Rozumiem pokaz
```

```callout
kind: wskazowka
title: Co zrobić, gdy pokaz wyjdzie inaczej?
text: |
  - **Dioda nie świeci w żadnym ustawieniu.** Sprawdź styki i baterię. Dioda niebieska albo biała potrzebuje ok. $3\ \text{V}$ – z dwóch zużytych ogniw może nie zaświecić. Dioda, którą ktoś kiedyś podłączył bez opornika, mogła się spalić.
  - **Przy zasilaczu sieciowym $50\ \text{Hz}$ obie diody świecą jednocześnie.** Świecą na zmianę, ale sto razy na sekundę – oko tego nie rozróżnia. Szybko przesuń układ w bok: zamiast ciągłej smugi zobaczysz przerywane kreski na przemian czerwone i zielone.
  - **Dioda świeci bardzo słabo.** Opornik może być za duży. Przy baterii $4{,}5\ \text{V}$ wystarczy $220$–$330\ \Omega$.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Kiedy dioda przewodzi prąd?'
    options:
      - text: 'gdy anoda (obszar p) jest połączona z biegunem „+”, a katoda (obszar n) z „−”'
        correct: true
        feedback: 'Tak. Nośniki płyną wtedy ku złączu i rekombinują, a w obwodzie płynie prąd.'
      - text: 'gdy anoda jest połączona z biegunem „−”'
        feedback: 'To kierunek zaporowy – nośniki odsuwają się od złącza i prąd nie płynie.'
      - text: 'zawsze, niezależnie od kierunku'
        feedback: 'Tak zachowuje się opornik. Dioda przewodzi tylko w jednym kierunku.'
  - question: 'Czym jest warstwa zaporowa?'
    options:
      - text: 'obszarem przy złączu p–n bez swobodnych nośników ładunku'
        correct: true
        feedback: 'Tak. W kierunku zaporowym poszerza się i blokuje przepływ prądu.'
      - text: 'warstwą izolatora naklejoną na diodę'
        feedback: 'Dioda to jeden kryształ. Warstwa zaporowa powstaje w nim sama, przy złączu p–n.'
      - text: 'opornikiem ochronnym'
        feedback: 'Opornik ochronny to osobny element, który ogranicza prąd w kierunku przewodzenia.'
  - question: 'Do źródła prądu przemiennego podłączono odbiornik przez jedną diodę. Jaki prąd płynie przez odbiornik?'
    options:
      - text: 'płynie zawsze w tę samą stronę, ale tylko co drugą połówkę okresu'
        correct: true
        feedback: 'Tak. Dioda przepuszcza połówki jednego kierunku – to prostownik jednopołówkowy.'
      - text: 'stały, bez żadnych zmian'
        feedback: 'Do wygładzenia potrzebny jest jeszcze kondensator. Sama dioda zostawia przerwy między połówkami.'
      - text: 'przemienny, tak jak bez diody'
        feedback: 'Dioda blokuje połówki jednego kierunku, więc prąd przestaje zmieniać kierunek.'
  - question: 'Dlaczego dioda świecąca niebieska potrzebuje większego napięcia niż czerwona?'
    options:
      - text: 'bo foton światła niebieskiego ma większą energię'
        correct: true
        feedback: 'Tak. Każdy elektron musi przekazać fotonowi więcej energii, a napięcie to energia na ładunek.'
      - text: 'bo niebieska dioda jest większa'
        feedback: 'Rozmiar obudowy nie ma znaczenia. Liczy się energia fotonu, która zależy od materiału diody.'
      - text: 'bo niebieskie światło jest słabsze'
        feedback: 'Barwa nie mówi o jasności. Niebieski foton niesie więcej energii niż czerwony.'
  - question: 'Po co diodę świecącą łączy się szeregowo z opornikiem?'
    options:
      - text: 'żeby ograniczyć prąd, który powyżej napięcia progowego rośnie bardzo szybko'
        correct: true
        feedback: 'Tak. Bez opornika niewielki nadmiar napięcia daje prąd, który niszczy diodę.'
      - text: 'żeby dioda przewodziła w obu kierunkach'
        feedback: 'Opornik nie zmienia kierunku przewodzenia diody.'
      - text: 'żeby zmienić barwę światła'
        feedback: 'Barwa zależy od materiału diody, a nie od opornika.'
```

## Podsumowanie

- **Dioda** to element ze złączem p–n, który przewodzi prąd tylko w jednym kierunku: od anody (obszar p) do katody (obszar n).
- W **kierunku przewodzenia** elektrony i dziury płyną ku złączu i rekombinują; w **kierunku zaporowym** odsuwają się od niego i powstaje warstwa zaporowa.
- **Prostownik** zamienia prąd przemienny w prąd płynący w jednym kierunku: jedna dioda – jednopołówkowy, mostek z czterech diod – dwupołówkowy, kondensator wygładza napięcie.
- W **diodzie świecącej** energia oddawana przy rekombinacji wylatuje jako foton; barwa zależy od materiału, a niebieskie diody potrzebują większego napięcia niż czerwone.
- Diodę świecącą zawsze łączymy z opornikiem ochronnym, a pokazy wykonujemy tylko przy niskich napięciach.
