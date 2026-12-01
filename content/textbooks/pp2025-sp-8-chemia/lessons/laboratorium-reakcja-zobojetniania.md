---
title: "Laboratorium: reakcja zobojętniania – kwas spotyka zasadę"
requirements: ["VII.1", "VII.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, na czym polega reakcja zobojętniania na poziomie jonów H⁺ i OH⁻,'
  - 'przeprowadzisz i opiszesz krok po kroku doświadczenie zobojętniania zasady sodowej kwasem solnym ze wskaźnikiem,'
  - 'zapiszesz i bezbłędnie zbilansujesz cząsteczkowe równania reakcji zobojętniania dla pięciu poznanych kwasów z wodorotlenkami.'
keywords: [reakcja zobojętniania, sól, woda, fenoloftaleina, papierek uniwersalny, równanie cząsteczkowe, kwas, wodorotlenek, zasada]
---

## Dwie żrące ciecze, z których powstaje słona woda

Wyobraź sobie dwie butelki na laboratoryjnym stole. W pierwszej znajduje się rozcieńczony **kwas chlorowodorowy** ($\text{HCl(aq)}$) – żrący roztwór o bardzo niskim $\text{pH}$, który rozpuszcza kamień w czajniku i piecze skórę. W drugiej jest **zasada sodowa** ($\text{NaOH(aq)}$) – równie niebezpieczny, śliski roztwór o bardzo wysokim $\text{pH}$, z którego produkuje się środki do udrażniania rur.

Co stanie się, gdy zmieszasz te dwie groźne substancje w dokładnie dobranych proporcjach?

Ani wybuch, ani jeszcze silniejsza trucizna! Dwa przeciwieństwa dosłownie się **kasują** – powstaje czysta woda oraz zwykła sól kuchenna ($\text{NaCl}$), a odczyn roztworu staje się idealnie **obojętny** ($\text{pH} = 7$). Ten sam mechanizm ratuje nas, gdy po zbyt obfitym posiłku pojawia się zgaga: tabletka z wodorotlenkiem magnezu ($\text{Mg}(\text{OH})_2$) zobojętnia nadmiar kwasu solnego w żołądku.

## Co dzieje się w zlewce na poziomie jonów?

Pamiętasz już z poprzednich lekcji, skąd bierze się odczyn roztworu wodnego:
- w roztworze **kwasu** pływają kationy wodoru $\text{H}^+$ (oraz aniony reszty kwasowej),
- w roztworze **zasady** pływają aniony wodorotlenkowe $\text{OH}^-$ (oraz kationy metalu).

Zajrzyj do zlewki przez „lupę” i dodawaj kwas po jednej kropli.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Każdy H⁺ znajduje swój OH⁻'
caption: 'Model: w zlewce jest 5 porcji jonów $\text{OH}^-$, a każda kropla kwasu wnosi 1 porcję jonów $\text{H}^+$ (w prawdziwym doświadczeniu kropli potrzeba więcej). pH policzono dla rozcieńczonych roztworów mocnego kwasu i mocnej zasady.'
height: 460
params: { widok: zobojetnianie, wskaznik: brak, kierunek: kwas-do-zasady }
controls:
  - { id: krople, label: Wkroplone krople, type: slider, min: 0, max: 8, step: 1, value: 0 }
  - { id: wkraplanie, label: Wkraplaj, type: toggle, value: false }
  - { id: sol, label: Pokaż jony soli, type: toggle, value: false }
steps:
  - title: Na początku sama zasada
    text: 'W zlewce jest zasada sodowa. W lupie widać 5 anionów $\text{OH}^-$ i ani jednego kationu $\text{H}^+$. Wskazówka stoi wysoko – odczyn zasadowy.'
    state: { krople: 0, wkraplanie: false, sol: false }
    focus: jon-oh
  - title: Pierwsza kropla kwasu
    text: 'Kropla wniosła jon $\text{H}^+$. Natychmiast połączył się z jednym $\text{OH}^-$ – w limonkowej obwódce widać nową cząsteczkę **wody**. Anionów $\text{OH}^-$ zostało 4.'
    state: { krople: 1, wkraplanie: false, sol: false }
  - title: Kolejne krople
    text: 'Po czterech kroplach został jeden $\text{OH}^-$. pH spadło tylko trochę – roztwór wciąż jest zasadowy.'
    state: { krople: 4, wkraplanie: false, sol: false }
  - title: Punkt zobojętnienia
    text: 'Piąta kropla: **wszystkie** jony $\text{H}^+$ i $\text{OH}^-$ połączyły się w pary. Nie ma nadmiaru żadnego z nich, a wskazówka skoczyła dokładnie na $\text{pH} = 7$.'
    state: { krople: 5, wkraplanie: false, sol: false }
  - title: Co zostało w roztworze?
    text: 'Włączone jony soli: kationy $\text{Na}^+$ z zasady i aniony $\text{Cl}^-$ z kwasu. Nie reagowały – pływają dalej. Razem z wodą to roztwór **chlorku sodu**.'
    state: { krople: 5, wkraplanie: false, sol: true }
    focus: sol
  - title: O jedną kroplę za dużo
    text: 'Szósta kropla nie ma już z czym reagować. Jej jon $\text{H}^+$ zostaje wolny i odczyn od razu robi się **kwasowy**.'
    state: { krople: 6, wkraplanie: false, sol: false }
    focus: jon-h
  - title: Twoja kolej
    text: 'Cofnij suwak na 0 i włącz „Wkraplaj”. Zatrzymaj wkraplanie dokładnie w punkcie zobojętnienia.'
    state: { krople: 0, wkraplanie: false, sol: false }
parts:
  - id: pipeta
    name: Pipeta
    text: 'Wkrapla roztwór po jednej kropli. W tym modelu każda kropla wnosi jedną porcję jonów.'
  - id: zlewka
    name: Zlewka
    text: 'Na początku jest w niej rozcieńczony roztwór podpisany wzorem. Barwa zależy od wskaźnika i od pH.'
  - id: lupa
    name: Lupa
    text: 'Pojedyncze drobiny w roztworze. Jedna drobina w lupie to jedna porcja jonów z modelu.'
  - id: jon-oh
    name: Anion wodorotlenkowy
    text: 'Jony $\text{OH}^-$ z zasady sodowej. Każdy może połączyć się z jednym jonem $\text{H}^+$.'
  - id: jon-h
    name: Kation wodoru
    text: 'Jony $\text{H}^+$ z kwasu chlorowodorowego. Wolne zostają dopiero wtedy, gdy zabraknie dla nich jonów $\text{OH}^-$.'
  - id: woda
    name: Cząsteczki wody
    text: 'Cząsteczka w limonkowej obwódce powstała w reakcji: $\text{H}^+ + \text{OH}^- \longrightarrow \text{H}_2\text{O}$. Blade cząsteczki to woda, która była w roztworze od początku.'
  - id: sol
    name: Jony soli
    text: 'Kationy $\text{Na}^+$ z zasady i aniony $\text{Cl}^-$ z kwasu nie biorą udziału w reakcji. Po odparowaniu wody utworzą kryształki chlorku sodu.'
  - id: wskaznik
    name: Wskaźnik
    text: 'Fenoloftaleina jest malinowa tylko w odczynie zasadowym. Papierek uniwersalny pozwala odczytać przybliżone pH.'
  - id: skala
    name: Skala pH
    text: 'Wskazówka pokazuje pH roztworu w zlewce. W punkcie zobojętnienia mocnego kwasu mocną zasadą stoi dokładnie na 7.'
  - id: piktogram
    name: Substancje żrące
    text: 'Kwas solny i zasada sodowa są żrące. Okulary ochronne i rękawiczki; w razie zachlapania skórę spłukuje się dużą ilością zimnej wody i powiadamia osobę prowadzącą.'
```

Kiedy wlewasz kwas do zasady, jony $\text{H}^+$ i $\text{OH}^-$ natychmiast się spotykają i łączą ze sobą. Każdy jon $\text{H}^+$ ma ładunek dodatni $+1$, a każdy jon $\text{OH}^-$ ładunek ujemny $-1$. Razem tworzą elektrycznie obojętną, doskonale znaną cząsteczkę **wody**:

$$
\text{H}^+ + \text{OH}^- \longrightarrow \text{H}_2\text{O}
$$

Gdy wszystkie jony $\text{H}^+$ znajdą swoje pary w postaci jonów $\text{OH}^-$, w roztworze nie ma już ani nadmiaru kwasu, ani nadmiaru zasady. A co zostaje z reszty? Kation metalu z wodorotlenku (np. $\text{Na}^+$) oraz anion reszty kwasowej z kwasu (np. $\text{Cl}^-$) – czyli jony budujące **sól**!

```callout
kind: definicja
title: Reakcja zobojętniania
text: '**Reakcja zobojętniania** to reakcja chemiczna między kwasem a wodorotlenkiem (zasadą), w której powstają **sól** i **woda**. Jej istotą jest łączenie się kationów wodoru $\text{H}^+$ z anionami wodorotlenkowymi $\text{OH}^-$ w obojętne cząsteczki wody $\text{H}_2\text{O}$.'
```

Całą przemianę można zapisać krótkim schematem ogólnym, który działa dla każdego kwasu i każdego wodorotlenku:

$$
\text{kwas} + \text{wodorotlenek} \longrightarrow \text{sól} + \text{woda}
$$

## Doświadczenie: polowanie na znikający malinowy kolor

W bezbarwnej wodzie ani kwas solny, ani zasada sodowa nie mają koloru. Skąd więc wiadomo, w której dokładnie sekundzie wszystkie jony $\text{OH}^-$ zostały już zobojętnione? Pomaga **wskaźnik kwasowo-zasadowy** – najlepiej **fenoloftaleina**, która w środowisku zasadowym świeci intensywnie malinowo, a w obojętnym i kwasowym jest całkowicie bezbarwna.

Najpierw prześledź przebieg doświadczenia w scenie – z fenoloftaleiną w zlewce.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Polowanie na znikający malinowy kolor'
caption: 'Doświadczenie wykonuje się w szkolnej pracowni, w okularach ochronnych i rękawiczkach. Model: zasadę w zlewce zobojętnia 5 kropli kwasu (naprawdę potrzeba ich więcej); barwy wskaźników przybliżone.'
height: 460
params: { widok: zobojetnianie }
controls:
  - { id: krople, label: Wkroplone krople, type: slider, min: 0, max: 8, step: 1, value: 0 }
  - { id: wkraplanie, label: Wkraplaj, type: toggle, value: false }
  - id: wskaznik
    label: Wskaźnik
    type: choice
    options: [{ value: fenoloftaleina, label: fenoloftaleina }, { value: papierek, label: papierek uniwersalny }]
  - id: kierunek
    label: Co wkraplasz
    type: choice
    options: [{ value: kwas-do-zasady, label: kwas do zasady }, { value: zasada-do-kwasu, label: zasadę do kwasu }]
steps:
  - title: Najpierw bezpieczeństwo
    text: 'Zasada sodowa i kwas solny są **żrące** – stąd znak przy zlewce. W pracowni: okulary ochronne i rękawiczki.'
    state: { krople: 0, wkraplanie: false, wskaznik: fenoloftaleina, kierunek: kwas-do-zasady }
    focus: piktogram
  - title: Zasada z fenoloftaleiną
    text: 'W zlewce jest rozcieńczona zasada sodowa z kilkoma kroplami fenoloftaleiny. Roztwór jest **malinowy** – odczyn zasadowy.'
    state: { krople: 0, wkraplanie: false, wskaznik: fenoloftaleina, kierunek: kwas-do-zasady }
  - title: Wkraplamy kwas
    text: 'Pipeta dodaje kwas chlorowodorowy kropla po kropli. Jonów $\text{OH}^-$ ubywa, ale dopóki choć trochę ich zostało, roztwór jest malinowy.'
    state: { krople: 0, wkraplanie: true, do: 4, wskaznik: fenoloftaleina, kierunek: kwas-do-zasady }
  - title: Jedna kropla i kolor znika
    text: 'Piąta kropla związała ostatnie jony $\text{OH}^-$. Roztwór **nagle się odbarwił** – to moment zobojętnienia. Tu kończymy wkraplanie.'
    state: { krople: 5, wkraplanie: false, wskaznik: fenoloftaleina, kierunek: kwas-do-zasady }
  - title: Sprawdzamy papierkiem
    text: 'Bezbarwna fenoloftaleina mówi tylko, że roztwór nie jest zasadowy. Papierek uniwersalny jest żółtozielony: $\text{pH} \approx 7$, odczyn obojętny.'
    state: { krople: 5, wkraplanie: false, wskaznik: papierek, kierunek: kwas-do-zasady }
  - title: A gdyby wpadła kropla za dużo?
    text: 'Fenoloftaleina nadal byłaby bezbarwna, ale papierek pokazuje czerwień: $\text{pH} < 7$, czyli nadmiar kwasu. Dlatego pod koniec wkrapla się bardzo ostrożnie.'
    state: { krople: 6, wkraplanie: false, wskaznik: papierek, kierunek: kwas-do-zasady }
  - title: Twoja kolej – odwrotnie
    text: 'Teraz w zlewce jest kwas, a w pipecie zasada. Przewidź: po której kropli fenoloftaleina zrobi się malinowa? Włącz „Wkraplaj” i sprawdź.'
    state: { krople: 0, wkraplanie: false, wskaznik: fenoloftaleina, kierunek: zasada-do-kwasu }
parts:
  - id: pipeta
    name: Pipeta
    text: 'Wkrapla roztwór po jednej kropli. W tym modelu każda kropla wnosi jedną porcję jonów.'
  - id: zlewka
    name: Zlewka
    text: 'Na początku jest w niej rozcieńczony roztwór podpisany wzorem. Barwa zależy od wskaźnika i od pH.'
  - id: lupa
    name: Lupa
    text: 'Pojedyncze drobiny w roztworze. Jedna drobina w lupie to jedna porcja jonów z modelu.'
  - id: jon-oh
    name: Anion wodorotlenkowy
    text: 'Jony $\text{OH}^-$ z zasady sodowej. Każdy może połączyć się z jednym jonem $\text{H}^+$.'
  - id: jon-h
    name: Kation wodoru
    text: 'Jony $\text{H}^+$ z kwasu chlorowodorowego. Wolne zostają dopiero wtedy, gdy zabraknie dla nich jonów $\text{OH}^-$.'
  - id: woda
    name: Cząsteczki wody
    text: 'Cząsteczka w limonkowej obwódce powstała w reakcji: $\text{H}^+ + \text{OH}^- \longrightarrow \text{H}_2\text{O}$. Blade cząsteczki to woda, która była w roztworze od początku.'
  - id: sol
    name: Jony soli
    text: 'Kationy $\text{Na}^+$ z zasady i aniony $\text{Cl}^-$ z kwasu nie biorą udziału w reakcji. Po odparowaniu wody utworzą kryształki chlorku sodu.'
  - id: wskaznik
    name: Wskaźnik
    text: 'Fenoloftaleina jest malinowa tylko w odczynie zasadowym. Papierek uniwersalny pozwala odczytać przybliżone pH.'
  - id: skala
    name: Skala pH
    text: 'Wskazówka pokazuje pH roztworu w zlewce. W punkcie zobojętnienia mocnego kwasu mocną zasadą stoi dokładnie na 7.'
  - id: piktogram
    name: Substancje żrące
    text: 'Kwas solny i zasada sodowa są żrące. Okulary ochronne i rękawiczki; w razie zachlapania skórę spłukuje się dużą ilością zimnej wody i powiadamia osobę prowadzącą.'
```

**Sprzęt i odczynniki:** zlewka (lub kolba stożkowa), pipeta, bagietka szklana, parownica, palnik z trójnogiem i siatką (lub płyta grzewcza), okulary ochronne i rękawiczki; rozcieńczony roztwór $\text{NaOH(aq)}$, rozcieńczony roztwór $\text{HCl(aq)}$, roztwór fenoloftaleiny, uniwersalne papierki wskaźnikowe ze skalą barwną.

```steps
title: Przebieg doświadczenia – zobojętnianie NaOH kwasem HCl(aq)
steps:
  - icon: 🥽
    title: Zasady BHP przed startem
    text: 'Załóż okulary ochronne i rękawiczki. Zarówno zasada sodowa ($\text{NaOH}$), jak i kwas solny ($\text{HCl(aq)}$) są żrące – w razie zachlapania natychmiast spłukuj skórę dużą ilością zimnej wody i powiadom osobę prowadzącą.'
  - icon: 🧪
    title: Przygotowanie roztworu zasady ze wskaźnikiem
    text: 'Wlej do czystej zlewki ok. $20\ \text{cm}^3$ rozcieńczonego roztworu zasady sodowej ($\text{NaOH}$) i dodaj 2–3 krople **fenoloftaleiny**. Obserwacja: bezbarwna ciecz natychmiast przybiera intensywną, **malinową barwę** (odczyn zasadowy, $\text{pH} > 7$).'
  - icon: 💧
    title: Powolne wkraplanie kwasu
    text: 'Nabierz pipetą rozcieńczony kwas chlorowodorowy ($\text{HCl(aq)}$) i powoli, kropla po kropli, wkraplaj go do zlewki, cały czas delikatnie mieszając zawartość bagietką. Zauważysz, że w miejscu wpadania kropli kolor na ułamek sekundy blednie, ale po zamieszaniu wraca.'
  - icon: ✨
    title: Moment zobojętnienia
    text: 'Pod koniec wkraplaj kwas bardzo ostrożnie – po jednej kropli. W pewnym momencie jedna kropla sprawia, że **cały roztwór nagle się odbarwia** i staje się przezroczysty jak woda! Zatrzymaj wkraplanie.'
  - icon: 📏
    title: Potwierdzenie papierkiem uniwersalnym
    text: 'Zanurz bagietkę w bezbarwnym roztworze i dotknij nią uniwersalnego papierka wskaźnikowego. Porównaj barwę ze skalą – papierek przyjmuje kolor żółtozielony, co oznacza **$\text{pH} \approx 7$** (odczyn obojętny). Jeśli pokazał $\text{pH} < 7$, oznacza to drobny nadmiar kwasu.'
  - icon: 🔥
    title: 'Opcjonalnie – sprawdźmy, co zostało w zlewce!'
    text: 'Przelej kilka centymetrów sześciennych obojętnego roztworu do parownicy i ostrożnie odparuj wodę (pod opieką osoby prowadzącej). Na dnie naczynia pojawią się drobne, **białe kryształki** – to powstała w reakcji sól, czyli **chlorek sodu** ($\text{NaCl}$).'
done: Obserwacje i wniosek gotowe!
```

```callout
kind: uwaga
title: Nigdy nie próbuj soli z laboratorium!
text: 'Nawet jeśli z równania reakcji wynika, że w parownicy powstał chlorek sodu ($\text{NaCl}$), **bezwzględnie nie wolno go próbować smakiem**. Po pierwsze, w roztworze znajduje się dodany wcześniej wskaźnik (fenoloftaleina). Po drugie, wystarczy jedna nadmiarowa kropla $\text{HCl}$ lub $\text{NaOH}$, aby w kryształkach zostały żrące ślady reagenta.'
```

**Wniosek z doświadczenia:** Podczas dodawania kwasu chlorowodorowego do zasady sodowej zachodzi **reakcja zobojętniania**. Jony $\text{OH}^-$ zostają związane przez jony $\text{H}^+$ w cząsteczki wody, dlatego odczyn zmienia się z zasadowego na obojętny, a produktami są chlorek sodu i woda:

$$
\text{HCl} + \text{NaOH} \longrightarrow \text{NaCl} + \text{H}_2\text{O}
$$

## Jak zapisywać i bilansować równania zobojętniania?

Pisanie równań zobojętniania staje się niezwykle proste, gdy zapamiętasz jedną sprytną regułę **parowania $\text{H}^+$ i $\text{OH}^-$**.

```callout
kind: wskazowka
title: Złoty trik na bilansowanie bez zgadywania
text: 'Każdy atom wodoru kwasowego ($\text{H}^+$) potrzebuje dokładnie jednej grupy wodorotlenkowej ($\text{OH}^-$), aby utworzyć jedną cząsteczkę wody ($\text{H}_2\text{O}$). Dlatego najpierw wyrównaj **liczbę wodorów w kwasie** z **liczbą grup $\text{OH}$ w wodorotlenku** – dokładnie tyle samo cząsteczek $\text{H}_2\text{O}$ powstanie po prawej stronie! Wzór soli układasz osobno na podstawie wartościowości metalu i reszty kwasowej.'
```

Prześledźmy tę metodę krok po kroku na najtrudniejszym szkolnym przykładzie – reakcji **kwasu fosforowego(V)** z **wodorotlenkiem wapnia**:

```derivation
title: 'Przykład – Kwas fosforowy(V) i wodorotlenek wapnia'
task: '\text{kwas fosforowy(V)} + \text{wodorotlenek wapnia} \longrightarrow \text{fosforan(V) wapnia} + \text{woda}'
idea: 'W zobojętnianiu każdy kation $\text{H}^+$ z kwasu łączy się z jednym anionem $\text{OH}^-$ z wodorotlenku w cząsteczkę wody, a pozostałe jony tworzą sól. Wzór soli bierzemy z wartościowości (wapń $\text{II}$, reszta $\text{PO}_4$ $\text{III}$, na krzyż: $\text{Ca}_3(\text{PO}_4)_2$), a potem wyrównujemy liczbę $\text{H}^+$ i $\text{OH}^-$ – ile par, tyle cząsteczek wody.'
steps:
  - eq: '\text{H}_3\text{PO}_4 + \text{Ca}(\text{OH})_2 \longrightarrow \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}'
    op: 'Wyrównujemy liczbę $\text{H}^+$ i $\text{OH}^-$ do $6$'
    why: 'Jedna cząsteczka $\text{H}_3\text{PO}_4$ daje $3$ kationy $\text{H}^+$, a jedna jednostka $\text{Ca}(\text{OH})_2$ – $2$ aniony $\text{OH}^-$. Najmniejsza liczba podzielna i przez $3$, i przez $2$ to $6$: bierzemy $2$ cząsteczki kwasu i $3$ jednostki wodorotlenku.'
  - eq: '2\,\text{H}_3\text{PO}_4 + 3\,\text{Ca}(\text{OH})_2 \longrightarrow \text{Ca}_3(\text{PO}_4)_2 + \text{H}_2\text{O}'
    op: 'Z $6$ par $\text{H}^+$ i $\text{OH}^-$ powstaje $6$ cząsteczek wody'
    why: 'Każda para – jeden $\text{H}^+$ i jeden $\text{OH}^-$ – łączy się w jedną cząsteczkę $\text{H}_2\text{O}$. Reszta zgadza się sama: $3$ atomy wapnia i $2$ grupy $\text{PO}_4$ po lewej to dokładnie skład jednej drobiny $\text{Ca}_3(\text{PO}_4)_2$.'
final: '2\,\text{H}_3\text{PO}_4 + 3\,\text{Ca}(\text{OH})_2 \longrightarrow \text{Ca}_3(\text{PO}_4)_2 + 6\,\text{H}_2\text{O}'
result: 'Sprawdzenie bilansu: po obu stronach mamy $12\ \text{H}$, $2\ \text{P}$, $14\ \text{O}$ oraz $3\ \text{Ca}$.'
```

## Pięć kwasów w akcji – przegląd wzorcowych równań

Poniższa tabela zbiera wzorcowe, zbilansowane równania cząsteczkowe dla wszystkich pięciu kwasów poznanych w tym rozdziale: $\text{HCl(aq)}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{H}_3\text{PO}_4$ oraz $\text{CH}_3\text{COOH}$.

| Kwas | Przykładowe równanie zobojętniania | Nazwa powstałej soli |
|---|---|---|
| kwas chlorowodorowy $\text{HCl(aq)}$ | $\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$ | chlorek sodu |
| kwas chlorowodorowy $\text{HCl(aq)}$ | $2\ \text{HCl} + \text{Mg}(\text{OH})_2 \to \text{MgCl}_2 + 2\ \text{H}_2\text{O}$ | chlorek magnezu |
| kwas azotowy(V) $\text{HNO}_3$ | $2\ \text{HNO}_3 + \text{Ca}(\text{OH})_2 \to \text{Ca}(\text{NO}_3)_2 + 2\ \text{H}_2\text{O}$ | azotan(V) wapnia |
| kwas siarkowy(VI) $\text{H}_2\text{SO}_4$ | $\text{H}_2\text{SO}_4 + 2\ \text{NaOH} \to \text{Na}_2\text{SO}_4 + 2\ \text{H}_2\text{O}$ | siarczan(VI) sodu |
| kwas siarkowy(VI) $\text{H}_2\text{SO}_4$ | $\text{H}_2\text{SO}_4 + \text{Ca}(\text{OH})_2 \to \text{CaSO}_4 + 2\ \text{H}_2\text{O}$ | siarczan(VI) wapnia |
| kwas fosforowy(V) $\text{H}_3\text{PO}_4$ | $\text{H}_3\text{PO}_4 + 3\ \text{KOH} \to \text{K}_3\text{PO}_4 + 3\ \text{H}_2\text{O}$ | fosforan(V) potasu |
| kwas fosforowy(V) $\text{H}_3\text{PO}_4$ | $2\ \text{H}_3\text{PO}_4 + 3\ \text{Ca}(\text{OH})_2 \to \text{Ca}_3(\text{PO}_4)_2 + 6\ \text{H}_2\text{O}$ | fosforan(V) wapnia |
| kwas octowy $\text{CH}_3\text{COOH}$ | $\text{CH}_3\text{COOH} + \text{NaOH} \to \text{CH}_3\text{COONa} + \text{H}_2\text{O}$ | octan sodu |

```callout
kind: zapamietaj
title: Uwaga na kwas octowy (CH₃COOH)!
text: 'W cząsteczce $\text{CH}_3\text{COOH}$ są cztery atomy wodoru, ale **tylko jeden** – ten stojący na samym końcu w grupie $-\text{COOH}$ – odłącza się jako $\text{H}^+$ i reaguje z $\text{OH}^-$. Trzy wodory w grupie $\text{CH}_3-$ są mocno związane z węglem i pozostają w reszcie octanowej $\text{CH}_3\text{COO}^-$. W solach kwasu octowego symbol metalu zapisujemy na końcu: $\text{CH}_3\text{COONa}$ (octan sodu), a dla metalu dwuwartościowego w nawiasie: $(\text{CH}_3\text{COO})_2\text{Ca}$ (octan wapnia).'
```

## Poćwicz w praktyce

```order
task: Ułóż etapy doświadczenia zobojętniania zasady sodowej kwasem solnym we właściwej kolejności.
items:
  - Założenie okularów ochronnych i rękawiczek oraz wlanie rozcieńczonego roztworu NaOH do zlewki.
  - Dodanie 2–3 kropli fenoloftaleiny – roztwór przybiera malinową barwę.
  - Powolne wkraplanie pipetą rozcieńczonego kwasu HCl(aq) przy ciągłym mieszaniu bagietką.
  - Zatrzymanie wkraplania dokładnie w chwili, gdy malinowa barwa znika i roztwór staje się bezbarwny.
  - Sprawdzenie odczynu uniwersalnym papierkiem wskaźnikowym (pH ≈ 7) oraz opcjonalne odparowanie wody w parownicy.
```

Spróbuj teraz samodzielnie zapisać i zbilansować poniższe równania w zeszycie, a dopiero potem odsłoń odpowiedzi!

```reveal
title: Zadanie 1 – kwas azotowy(V) i wodorotlenek magnezu
prompt: 'Zapisz i zbilansuj równanie cząsteczkowe reakcji zobojętniania kwasu azotowego(V) ($\text{HNO}_3$) za pomocą wodorotlenku magnezu ($\text{Mg}(\text{OH})_2$). Podaj nazwę powstałej soli.'
hint: 'Jedna grupa $\text{Mg}(\text{OH})_2$ dostarcza aż 2 jony $\text{OH}^-$, a $\text{HNO}_3$ tylko 1 jon $\text{H}^+$. Ile cząsteczek kwasu i ile cząsteczek wody trzeba zapisać?'
idea: 'Każdy $\text{H}^+$ z kwasu łączy się z jednym $\text{OH}^-$ w cząsteczkę wody. Wzór soli z wartościowości: magnez $\text{II}$, reszta $\text{NO}_3$ $\text{I}$, więc $\text{Mg}(\text{NO}_3)_2$.'
steps:
  - eq: '\text{HNO}_3 + \text{Mg}(\text{OH})_2 \longrightarrow \text{Mg}(\text{NO}_3)_2 + \text{H}_2\text{O}'
    op: 'Dobieramy $2$ cząsteczki $\text{HNO}_3$'
    why: 'Jedna jednostka $\text{Mg}(\text{OH})_2$ dostarcza $2$ aniony $\text{OH}^-$, a cząsteczka $\text{HNO}_3$ tylko $1$ kation $\text{H}^+$ – potrzeba dwóch cząsteczek kwasu. Dają one też $2$ reszty $\text{NO}_3$, tyle, ile ma sól.'
  - eq: '2\,\text{HNO}_3 + \text{Mg}(\text{OH})_2 \longrightarrow \text{Mg}(\text{NO}_3)_2 + \text{H}_2\text{O}'
    op: 'Z $2$ par $\text{H}^+$ i $\text{OH}^-$ powstają $2$ cząsteczki wody'
final: '2\,\text{HNO}_3 + \text{Mg}(\text{OH})_2 \longrightarrow \text{Mg}(\text{NO}_3)_2 + 2\,\text{H}_2\text{O}'
result: 'Powstała sól to **azotan(V) magnezu** ($\text{Mg}(\text{NO}_3)_2$). Sprawdzenie bilansu: $4\ \text{H}$, $2\ \text{N}$, $8\ \text{O}$ i $1\ \text{Mg}$ po obu stronach.'
```

```reveal
title: Zadanie 2 – kwas fosforowy(V) i wodorotlenek sodu
prompt: 'Zapisz i zbilansuj równanie cząsteczkowe reakcji kwasu fosforowego(V) ($\text{H}_3\text{PO}_4$) z wodorotlenkiem sodu ($\text{NaOH}$). Podaj nazwę powstałej soli.'
hint: 'Kwas $\text{H}_3\text{PO}_4$ ma 3 wodory kwasowe, więc potrzebuje 3 grup $\text{OH}^-$ z zasady sodowej.'
idea: 'Każdy $\text{H}^+$ z kwasu łączy się z jednym $\text{OH}^-$ w cząsteczkę wody. Wzór soli z wartościowości: sód $\text{I}$, reszta $\text{PO}_4$ $\text{III}$, więc $\text{Na}_3\text{PO}_4$.'
steps:
  - eq: '\text{H}_3\text{PO}_4 + \text{NaOH} \longrightarrow \text{Na}_3\text{PO}_4 + \text{H}_2\text{O}'
    op: 'Dobieramy $3$ jednostki $\text{NaOH}$'
    why: 'Cząsteczka $\text{H}_3\text{PO}_4$ oddaje $3$ kationy $\text{H}^+$, a każda jednostka $\text{NaOH}$ – tylko $1$ anion $\text{OH}^-$. Trzy jednostki $\text{NaOH}$ dają też $3$ atomy sodu – tyle, ile ma $\text{Na}_3\text{PO}_4$.'
  - eq: '\text{H}_3\text{PO}_4 + 3\,\text{NaOH} \longrightarrow \text{Na}_3\text{PO}_4 + \text{H}_2\text{O}'
    op: 'Z $3$ par $\text{H}^+$ i $\text{OH}^-$ powstają $3$ cząsteczki wody'
final: '\text{H}_3\text{PO}_4 + 3\,\text{NaOH} \longrightarrow \text{Na}_3\text{PO}_4 + 3\,\text{H}_2\text{O}'
result: 'Powstała sól to **fosforan(V) sodu** ($\text{Na}_3\text{PO}_4$). Sprawdzenie bilansu: $6\ \text{H}$, $1\ \text{P}$, $7\ \text{O}$ i $3\ \text{Na}$ po obu stronach.'
```

```reveal
title: Zadanie 3 – kwas octowy i wodorotlenek wapnia
prompt: 'Zapisz i zbilansuj równanie reakcji kwasu octowego ($\text{CH}_3\text{COOH}$) z wodorotlenkiem wapnia ($\text{Ca}(\text{OH})_2$). Pamiętaj, ile wodorów kwasowych ma kwas octowy!'
hint: 'Jedna cząsteczka $\text{CH}_3\text{COOH}$ oddaje tylko 1 jon $\text{H}^+$, a $\text{Ca}(\text{OH})_2$ ma 2 grupy $\text{OH}^-$.'
idea: 'Każdy $\text{H}^+$ z kwasu łączy się z jednym $\text{OH}^-$ w cząsteczkę wody. Wzór soli z wartościowości: reszta octanowa $\text{CH}_3\text{COO}$ $\text{I}$, wapń $\text{II}$, więc $(\text{CH}_3\text{COO})_2\text{Ca}$.'
steps:
  - eq: '\text{CH}_3\text{COOH} + \text{Ca}(\text{OH})_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O}'
    op: 'Dobieramy $2$ cząsteczki kwasu octowego'
    why: 'Kwas octowy ma cztery atomy wodoru, ale jako $\text{H}^+$ odrywa się tylko jeden – ten z grupy $-\text{COOH}$. Na $2$ aniony $\text{OH}^-$ z $\text{Ca}(\text{OH})_2$ potrzeba więc $2$ cząsteczek kwasu.'
  - eq: '2\,\text{CH}_3\text{COOH} + \text{Ca}(\text{OH})_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O}'
    op: 'Z $2$ par $\text{H}^+$ i $\text{OH}^-$ powstają $2$ cząsteczki wody'
final: '2\,\text{CH}_3\text{COOH} + \text{Ca}(\text{OH})_2 \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + 2\,\text{H}_2\text{O}'
result: 'Powstała sól to **octan wapnia** ($(\text{CH}_3\text{COO})_2\text{Ca}$). Sprawdzenie bilansu: $4\ \text{C}$, $10\ \text{H}$, $6\ \text{O}$ i $1\ \text{Ca}$ po obu stronach.'
```

## Sprawdź się

```quiz
title: Sprawdź się – reakcja zobojętniania
questions:
  - question: Jakie produkty powstają zawsze w reakcji zobojętniania kwasu wodorotlenkiem?
    options:
      - text: sól i woda
        correct: true
      - text: sól i wodór
        feedback: 'Wodór wydziela się w reakcji kwasu z aktywnym metalem, a nie z wodorotlenkiem. W zobojętnianiu jony H⁺ i OH⁻ tworzą wodę!'
      - text: dwa tlenki metali
        feedback: W reakcji kwasu z wodorotlenkiem powstają sól oraz cząsteczki wody H₂O.
      - text: tlen i dwutlenek węgla
        feedback: Te gazy nie są produktami reakcji zobojętniania kwasu zasadą.
  - question: 'Dlaczego w doświadczeniu z $\text{NaOH}$ i $\text{HCl(aq)}$ roztwór z fenoloftaleiną odbarwia się po dodaniu odpowiedniej ilości kwasu?'
    options:
      - text: 'Ponieważ jony $\text{OH}^-$ zostały związane przez jony $\text{H}^+$ w cząsteczki wody i roztwór przestał mieć odczyn zasadowy.'
        correct: true
      - text: Ponieważ kwas chlorowodorowy niszczy i odparowuje fenoloftaleinę ze zlewki.
        feedback: Fenoloftaleina zostaje w roztworze – po prostu w środowisku obojętnym i kwasowym jest bezbarwna.
      - text: Ponieważ sól kuchenna ma biały kolor i przykrywa barwę malinową.
        feedback: 'Roztwór chlorku sodu jest całkowicie przezroczysty, a zmiana barwy wskaźnika wynika ze spadku pH.'
  - question: 'Które równanie reakcji zobojętniania jest zapisane i zbilansowane POPRAWNIE?'
    options:
      - text: '$\text{H}_2\text{SO}_4 + 2\ \text{NaOH} \to \text{Na}_2\text{SO}_4 + 2\ \text{H}_2\text{O}$'
        correct: true
      - text: '$\text{H}_2\text{SO}_4 + \text{NaOH} \to \text{NaSO}_4 + \text{H}_2\text{O}$'
        feedback: 'Sód jest jednowartościowy, a reszta siarczanowa(VI) dwuwartościowa – wzór soli to $\text{Na}_2\text{SO}_4$, więc potrzeba $2\ \text{NaOH}$ i powstają $2\ \text{H}_2\text{O}$.'
      - text: '$\text{H}_2\text{SO}_4 + 2\ \text{NaOH} \to \text{Na}_2\text{SO}_4 + \text{H}_2\text{O}$'
        feedback: 'Policz atomy wodoru: po lewej są 4 (2 z kwasu i 2 z zasady), więc po prawej muszą powstać $2\ \text{H}_2\text{O}$!'
      - text: '$2\ \text{H}_2\text{SO}_4 + \text{NaOH} \to \text{Na}_2\text{SO}_4 + 2\ \text{H}_2\text{O}$'
        feedback: 'Po lewej jest tylko 1 atom sodu, a po prawej 2 – ten zapis nie spełnia prawa zachowania masy.'
  - question: 'Ile cząsteczek wody powstaje w zbilansowanym równaniu reakcji $2\ \text{H}_3\text{PO}_4 + 3\ \text{Ca}(\text{OH})_2 \to \text{Ca}_3(\text{PO}_4)_2 + \dots\ \text{H}_2\text{O}$?'
    options:
      - text: '6'
        correct: true
      - text: '3'
        feedback: 'Z $2\ \text{H}_3\text{PO}_4$ mamy 6 atomów wodoru kwasowego, a z $3\ \text{Ca}(\text{OH})_2$ aż 6 grup $\text{OH}$ – razem tworzą 6 cząsteczek $\text{H}_2\text{O}$.'
      - text: '5'
        feedback: 'Liczby wodorów i grup OH się parują, a nie sumują ze współczynnikami (2 + 3).'
      - text: '2'
        feedback: 'Sprawdź liczbę atomów wodoru po lewej stronie: $2 \cdot 3 + 3 \cdot 2 = 12$ atomów H, czyli 6 cząsteczek $\text{H}_2\text{O}$.'
  - question: 'Co jest produktem reakcji kwasu octowego ($\text{CH}_3\text{COOH}$) z wodorotlenkiem potasu ($\text{KOH}$)?'
    options:
      - text: '$\text{CH}_3\text{COOK} + \text{H}_2\text{O}$'
        correct: true
      - text: '$\text{K}_4\text{CH}_3\text{COO} + 4\ \text{H}_2\text{O}$'
        feedback: 'W kwasie octowym tylko jeden końcowy atom wodoru reaguje z grupą $\text{OH}^-$!'
      - text: '$\text{CH}_3\text{COOK} + \text{H}_2$'
        feedback: 'Kwas + wodorotlenek zawsze daje sól i wodę, a nie gazowy wodór.'
```

## Podsumowanie

- **Reakcja zobojętniania** zachodzi według schematu: $\text{kwas} + \text{wodorotlenek} \to \text{sól} + \text{woda}$.
- Istotą zobojętniania jest łączenie się kationów wodoru $\text{H}^+$ z anionami wodorotlenkowymi $\text{OH}^-$ w obojętne cząsteczki wody: $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$.
- Przebieg reakcji w laboratorium najłatwiej śledzić z **fenoloftaleiną**: malinowy roztwór zasady odbarwia się dokładnie w momencie zobojętnienia, a papierek uniwersalny potwierdza $\text{pH} \approx 7$.
- Aby bezbłędnie zbilansować równanie zobojętniania, najpierw dobierz jednakową liczbę atomów wodoru kwasowego i grup $\text{OH}$ – ta sama liczba wskaże liczbę cząsteczek powstałej wody.
- W kwasie octowym ($\text{CH}_3\text{COOH}$) odłącza się wyłącznie jeden, końcowy atom wodoru, dlatego z $\text{NaOH}$ powstaje octan sodu ($\text{CH}_3\text{COONa}$) i jedna cząsteczka wody.
