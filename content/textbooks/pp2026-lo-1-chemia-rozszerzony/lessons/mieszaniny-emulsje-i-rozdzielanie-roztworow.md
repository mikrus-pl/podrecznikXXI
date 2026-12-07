---
title: "Roztwory właściwe, koloidy, zawiesiny, emulsje i projektowanie rozdzielania mieszanin"
requirements: ["V.1", "V.4", "V.5"]
minutes: 45
status: recenzja
goals:
  - rozróżnisz układy homogeniczne i heterogeniczne oraz porównasz roztwory właściwe, koloidy i zawiesiny,
  - opiszesz zjawiska typowe dla koloidów (efekt Tyndalla, zol, żel, koagulacja, peptyzacja) oraz tworzenie emulsji z udziałem emulgatorów,
  - zaprojektujesz metody rozdzielania mieszanin niejednorodnych i jednorodnych (sączenie, dekantacja, krystalizacja, destylacja, ekstrakcja, chromatografia, elektroforeza).
keywords: [układ homogeniczny, układ heterogeniczny, roztwór właściwy, koloid, efekt Tyndalla, zol, żel, koagulacja, peptyzacja, emulsja, emulgator, destylacja, ekstrakcja, chromatografia, elektroforeza]
---

## Dlaczego przez roztwór soli nie widać wiązki lasera, a przez rozcieńczone mleko widać ją wyraźnie?

Na pierwszy rzut oka szklanka wody z rozpuszczoną solą, szklanka wody z odrobiną białka jaja i szklanka wody z drobno rozdrobnioną kredą to po prostu „woda z czymś”. Wystarczy jednak poświecić przez nie wąską wiązką światła (np. z laserowego wskaźnika) i przepuścić je przez sączek, aby odkryć trzy zupełnie różne światy układów dyspersyjnych. To właśnie **rozmiar rozproszonych cząstek** oraz **oddziaływania między fazami** decydują o tym, czy układ jest trwały i jaką metodą rozdzielisz go z powrotem na czyste składniki.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli chcesz odświeżyć różnicę między mieszaniną a związkiem, budowę cząsteczek amfifilowych lub sposób opisywania doświadczeń, otwórz wybraną kartę.
tabs:
  - label: Mieszanina a związek
    text: 'W mieszaninie składniki zachowują swoje właściwości i można je rozdzielić metodami fizycznymi – bez przeprowadzania reakcji chemicznej.'
    link: /lekcja/pp2025-sp-7-chemia/mieszanina-a-zwiazek-chemiczny
    linkLabel: Wróć do mieszanin (klasa VII)
  - label: Fragmenty polarne i niepolarne
    text: 'Substancje polarne dobrze rozpuszczają się w wodzie, a niepolarne w rozpuszczalnikach niepolarnych („podobne rozpuszcza podobne”).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/fragmenty-polarne-i-niepolarne
    linkLabel: Wróć do polarności cząsteczek (zakres podstawowy)
  - label: Izolacja i rozdział
    text: 'Sączenie, dekantacja, krystalizacja i destylacja wykorzystują różnice w rozpuszczalności, gęstości lub temperaturze wrzenia.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/planowanie-syntezy-i-rozdzial-mieszanin
    linkLabel: Wróć do rozdzielania mieszanin (zakres podstawowy)
  - label: Obserwacje i wnioski
    text: 'W opisie doświadczenia oddzielasz to, co bezpośrednio widać (obserwacja), od tego, co z tego wynika (wniosek).'
    link: /lekcja/pp2025-sp-7-chemia/jak-opisac-doswiadczenie
    linkLabel: Wróć do opisywania doświadczeń (klasa VII)
```

## Układy homogeniczne i heterogeniczne: roztwór właściwy, koloid i zawiesina

Każdą mieszaninę możesz opisać jako **układ dyspersyjny**, złożony z **fazy rozpraszającej** (ośrodka, np. wody) i **fazy rozproszonej** (np. jonów soli, makrocząsteczek białka albo ziaren piasku).

- **Układ homogeniczny (jednorodny)** składa się z jednej fazy – nie da się w nim odróżnić składników ani gołym okiem, ani pod mikroskopem optycznym (np. roztwór wodny $\text{NaCl}$, powietrze bez pyłów, stop mosiądzu).
- **Układ heterogeniczny (niejednorodny)** składa się z co najmniej dwóch faz rozdzielonych powierzchnią graniczną (np. piasek z wodą, emulsja oleju z wodą, zawiesina kredy w wodzie).

Najpierw zobacz, co odróżnia trzy szklanki z pytania na początku lekcji:

```scene
model: chemia/mieszanina-tyndall
title: 'Roztwór, koloid i zawiesina w trzech prostych badaniach'
caption: 'Trzy naczynia z lekcji i trzy badania: wiązka światła z boku, sączenie i odstawienie. Na dole – średnice cząstek na skali logarytmicznej (rzędy wielkości). Wybierz badanie pod sceną.'
height: 480
params: { badanie: laser }
controls:
  - id: badanie
    label: Badanie
    type: choice
    options: [{ value: oko, label: bez lasera }, { value: laser, label: laser }, { value: saczek, label: sączek }, { value: odstawienie, label: odstawienie }]
steps:
  - title: Na oko – dwie klarowne ciecze
    text: 'W świetle dziennym roztwór $\text{NaCl}$ i rozcieńczony zol białka wyglądają tak samo – oba są klarowne. Zawiesina kredy jest mętna i biała. Gołym okiem nie odróżnisz roztworu od koloidu.'
    state: { badanie: oko }
  - title: Wiązka światła z boku
    text: 'Wąska wiązka lasera przechodzi przez naczynia. W roztworze $\text{NaCl}$ jej drogi nie widać – świeci tylko tam, gdzie trafia w szkło. W zolu białka widać jasną smugę: to **efekt Tyndalla**. W zawiesinie światło rozprasza się tuż przy ściance i dalej nie dociera.'
    state: { badanie: laser }
  - title: Dlaczego? Decyduje rozmiar cząstek
    text: 'Każda cząstka rozprasza trochę światła na boki. Dla cząstek dużo mniejszych od długości fali to rozproszenie rośnie jak szósta potęga średnicy: cząstka $10$ razy większa rozprasza milion razy więcej. Jony ($0{,}3\ \text{nm}$) rozpraszają znikomo, cząstki koloidu ($1$–$100\ \text{nm}$) – na tyle, że widać drogę wiązki. Ziarna kredy są większe od długości fali i rozpraszają niemal całe światło, więc ciecz jest mętna.'
    state: { badanie: laser }
  - title: Sączek
    text: 'Pory bibuły są dużo większe od jonów i od cząstek koloidu, więc roztwór i zol przechodzą przez sączek bez zmian. Ziarna kredy zostają na sączku, a przesącz jest klarowny.'
    state: { badanie: saczek }
  - title: Po odstawieniu
    text: 'Ziarna kredy opadają na dno – zawiesina ulega sedymentacji. Cząstki zolu nie opadają: bez przerwy zderzają się z cząsteczkami wody (ruchy Browna), co utrzymuje je w całej objętości cieczy.'
    state: { badanie: odstawienie }
  - title: Twoja kolej
    text: 'Przełączaj badania pod sceną i dla każdego naczynia zapisz trzy obserwacje: wiązka, sączek, osad po odstawieniu. Porównaj je z tabelą poniżej – każda jej kolumna opisuje jedno naczynie.'
    state: { badanie: oko }
parts:
  - id: roztwor
    name: Roztwór właściwy
    text: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ (ok. $0{,}3\ \text{nm}$) wśród cząsteczek wody. Układ homogeniczny: przechodzi przez sączek, nie opada i nie rozprasza wiązki.'
  - id: koloid
    name: Koloid (zol)
    text: 'Cząsteczki białka (kilka nanometrów) rozproszone w wodzie. Przechodzą przez sączek i nie opadają, ale rozpraszają światło – widać efekt Tyndalla.'
  - id: zawiesina
    name: Zawiesina
    text: 'Ziarna kredy (mikrometry) – układ heterogeniczny. Ciecz jest mętna, ziarna opadają na dno i zostają na sączku.'
  - id: wiazka
    name: Wiązka światła
    text: 'Laser świeci z boku. W powietrzu drogi wiązki prawie nie widać – na rysunku zaznaczono ją kropkami.'
  - id: rozmiary
    name: Rozmiary cząstek
    text: 'Skala logarytmiczna: każdy krok w prawo to dziesięć razy większa średnica. Granice $1\ \text{nm}$ i $100\ \text{nm}$ dzielą roztwory, koloidy i zawiesiny; żółte pasmo to długości fal światła widzialnego.'
```

Granice między trzema typami układów dyspersyjnych wyznacza **średnica cząstek fazy rozproszonej**:

| Cecha | Roztwór właściwy | Roztwór koloidalny (koloid) | Zawiesina |
| :--- | :--- | :--- | :--- |
| **Średnica cząstek** | $< 10^{-9}\ \text{m}$ ($< 1\ \text{nm}$) | $10^{-9}$–$10^{-7}\ \text{m}$ ($1$–$100\ \text{nm}$) | $> 10^{-7}\ \text{m}$ ($> 100\ \text{nm}$) |
| **Charakter układu** | jednorodny (homogeniczny) | mikroheterogeniczny (dwufazowy w skali nano) | niejednorodny (heterogeniczny) |
| **Przechodzenie przez zwykły sączek** | tak | tak (zatrzymują je błony półprzepuszczalne / dializacyjne) | nie – osad zostaje na sączku |
| **Sedymentacja (opadanie)** | nie zachodzi | nie zachodzi samorzutnie (ruchy Browna) | zachodzi pod wpływem grawitacji |
| **Efekt Tyndalla** | nie występuje | **występuje** (wyraźny stożek światła) | silnie rozprasza i tłumi światło (mętny) |
| **Przykłady** | woda z $\text{NaCl}$, woda z cukrem, etanol z wodą | roztwór białka jaja, kleik skrobiowy, mleko, mgła, zol $\text{Fe(OH)}_3$ | woda z kredą ($\text{CaCO}_3$), woda z mąką, woda z piaskiem |

```callout
kind: definicja
title: Efekt Tyndalla
text: |
  **Efekt Tyndalla** to zjawisko rozpraszania wiązki światła przez cząstki fazy rozproszonej w koloidzie, dzięki czemu droga promienia staje się wyraźnie widoczna z boku jako jasny stożek świetlny. Pozwala w kilka sekund odróżnić klarowny koloid (np. zol białka lub krzemionki) od roztworu właściwego (np. roztworu $\text{NaCl}$), w którym wiązka przechodzi bez widocznego śladu.
```

## Świat koloidów: zol, żel, koagulacja i peptyzacja

Koloidy odgrywają kluczową rolę w biologii, żywności i przemyśle – cytozol w komórkach, krew, mleko, galaretka i dym to właśnie układy koloidalne.

- **Zol** to koloid ciekły, w którym cząstki fazy rozproszonej poruszają się swobodnie w cieczy (np. świeże białko jaja w wodzie, zol wodorotlenku żelaza(III), mleko).
- **Żel** to koloid o konsystencji galaretowatej lub półstałej – cząstki fazy rozproszonej łączą się w przestrzenną sieć, w której oczkach uwięziona jest ciecz (np. galaretka owocowa, żel krzemionkowy, ścięte białko).
- **Koagulacja** to łączenie się drobnych cząstek koloidalnych w większe agregaty, prowadzące do przejścia zolu w żel lub wytrącenia osadu. Wywołują ją m.in. dodatek elektrolitu, zmiana temperatury lub wstrząsanie.
  - **Koagulacja odwracalna (np. wysalanie białek)** zachodzi pod wpływem stężonych roztworów soli metali lekkich (np. $\text{NaCl}$, $\text{Na}_2\text{SO}_4$, $(\text{NH}_4)_2\text{SO}_4$). Jony soli odbierają cząstkom koloidalnym otoczkę wodną, ale nie niszczą ich struktury przestrzennej.
  - **Koagulacja nieodwracalna (np. denaturacja białek)** zachodzi pod wpływem wysokiej temperatury, soli metali ciężkich ($\text{CuSO}_4$, $\text{Pb(NO}_3)_2$), etanolu czy mocnych kwasów i trwale niszczy budowę przestrzenną makrocząsteczek.
- **Peptyzacja** to proces odwrotny do koagulacji odwracalnej: przeprowadzenie świeżo skoagulowanego żelu lub osadu z powrotem w zol (np. przez dodanie dużej ilości wody destylowanej po wysaleniu białka, co odbudowuje otoczki hydratacyjne).

## Emulsje (O/W, W/O) i rola emulgatorów

Gdy zmieszasz olej roślinny z wodą, otrzymasz układ dwóch niemieszających się cieczy – woda jest polarna (tworzy wiązania wodorowe), a olej niepolarny. Po energicznym wstrząśnięciu olej rozbija się na drobne kropelki zawieszone w wodzie – powstaje nietrwała **emulsja**, która po kilkunastu sekundach rozwarstwia się z powrotem (kropelki zlewają się ze sobą, czyli ulegają koalescencji).

Co zmienia emulgator? Zobacz to w skali cząsteczek:

```scene
model: chemia/cis-tluszcze-i-micele-mydla
title: 'Emulgator na granicy olej–woda'
caption: 'Model płaski i umowny: emulgatorem jest tu mydło (aniony stearynianowe), kropla w środku to olej. Liczba cząsteczek i proporcje nie są w skali.'
height: 460
params: { widok: micela, ca: 0, jony: true }
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: wolne cząsteczki }, { value: 1, label: kropla w otoczce }, { value: 2, label: dwie kropelki }]
steps:
  - title: Cząsteczka o dwóch końcach
    text: 'Emulgatorem jest tu mydło – stearynian sodu; detergent z płynu do mycia naczyń działa tak samo. Anion ma polarną, naładowaną **główkę** $-\text{COO}^-$, która silnie oddziałuje z cząsteczkami wody, i długi niepolarny **ogonek** węglowodorowy. W środku – kropla oleju, który z wodą się nie miesza.'
    state: { etap: 0 }
  - title: Otoczka na granicy faz
    text: 'Ogonki wnikają w kroplę oleju, a główki zostają w wodzie. Kropla jest otoczona warstewką emulgatora – na rysunku taki układ nazwano micelą. Powierzchnia kropli ma ładunek ujemny i otoczkę z cząsteczek wody.'
    state: { etap: 1 }
  - title: Kropelki się nie zlewają
    text: 'Dwie takie kropelki mają na powierzchni ładunki tego samego znaku, więc się odpychają. Bez emulgatora kropelki łączą się w coraz większe krople (koalescencja), olej wypływa na wierzch i emulsja się rozwarstwia.'
    state: { etap: 2 }
  - title: Emulsja O/W i W/O
    text: 'Kropelki oleju w wodzie to emulsja typu O/W – jak mleko czy majonez. W emulsji W/O (masło) jest odwrotnie: kropelki wody w tłuszczu, a emulgator zwraca się główkami do wody w środku kropli, ogonkami na zewnątrz.'
    state: { etap: 2 }
  - title: Twoja kolej
    text: 'Przełączaj etapy pod sceną i opisz własnymi słowami, dlaczego w probówce z detergentem emulsja nie rozwarstwia się po odstawieniu, a w probówce kontrolnej – tak.'
    state: { etap: 1 }
parts:
  - id: glowa
    name: Główka (hydrofilowa)
    text: 'Grupa $-\text{COO}^-$ z ładunkiem ujemnym; przyciąga cząsteczki wody.'
  - id: ogon
    name: Ogonek (hydrofobowy)
    text: 'Długi łańcuch węglowodorowy – niepolarny, mieści się w kropli oleju.'
  - id: tluszcz
    name: Kropla oleju
    text: 'Olej roślinny to tłuszcz ciekły – niepolarny, nie miesza się z wodą.'
  - id: bilans
    name: Opis
    text: 'Ile anionów otacza kroplę i co z tego wynika.'
```

```callout
kind: definicja
title: Emulsja i emulgator
text: |
  **Emulsja** to układ niejednorodny (heterogeniczny) złożony z dwóch niemieszających się cieczy, z których jedna jest rozproszona w postaci drobnych kropelek w drugiej:
  - **O/W (olej w wodzie)** – kropelki fazy olejowej w wodzie (np. mleko, majonez, lekkie kremy nawilżające),
  - **W/O (woda w oleju)** – kropelki wody w fazie tłuszczowej (np. masło, margaryna, tłuste kremy ochronne).

  **Emulgator** (substancja powierzchniowo czynna) to związek o budowie amfifilowej – jego cząsteczka ma **polarną (hydrofilową) „główkę”** oraz **niepolarny (hydrofobowy) „ogonek”**. Ustawia się na granicy faz olej–woda, otaczając kropelki ochronną warstewką i zapobiegając ich ponownemu zlewaniu się.
```

### Doświadczenie: tworzenie i stabilizacja emulsji

1. Do dwóch probówek wlej po $5\ \text{cm}^3$ wody destylowanej i po $2\ \text{cm}^3$ oleju roślinnego.
2. Probówka 1 (próba kontrolna): pozostaw bez dodatków. Probówka 2 (próba badawcza): dodaj kilka kropli płynu do mycia naczyń (detergentu) lub odrobinę żółtka jaja kurzego (zawierającego naturalny emulgator – **lecytynę**).
3. Obie probówki zatkaj korkami, energicznie wstrząsaj przez $15$ sekund i odstaw w statywie.
- **Obserwacje**: w probówce 1 początkowo mętna mieszanina szybko rozwarstwia się na dwie wyraźne warstwy (olej o mniejszej gęstości wypływa na wierzch); w probówce 2 powstaje jednolita wizualnie, mlecznobiała, mętna mieszanina, która nie rozwarstwia się po odstawieniu.
- **Wniosek**: woda i olej nie mieszają się ze sobą, tworząc nietrwałą emulsję; obecność emulgatora (detergentu lub lecytyny) stabilizuje kropelki oleju w wodzie, umożliwiając powstanie trwałej emulsji typu O/W.

## Projektowanie metod rozdzielania mieszanin

Wybór metody rozdzielania zależy przede wszystkim od tego, czy mieszanina jest **niejednorodna** (V.5), czy stanowi **roztwór właściwy** (V.4), oraz jaką **różnicą właściwości fizycznych** różnią się jej składniki.

| Metoda rozdzielania | Typ mieszaniny | Wykorzystywana różnica właściwości | Kluczowy sprzęt | Przykłady zastosowań |
| :--- | :--- | :--- | :--- | :--- |
| **Dekantacja** | niejednorodna (ciało stałe + ciecz) | różnica gęstości i szybka sedymentacja | zlewka, bagietka | piasek w wodzie, ciężki osad $\text{CuO}$ |
| **Sączenie (filtracja)** | niejednorodna (ciało stałe + ciecz) | różnica wielkości cząstek (pory sączka) | lejek, sączek bibułowy, zlewka, bagietka | kreda ($\text{CaCO}_3$) w wodzie, osad $\text{AgCl}$ |
| **Rozdzielanie w rozdzielaczu** | niejednorodna (dwie niemieszające się ciecze) | różnica gęstości i brak mieszalności | rozdzielacz ze szlifem i kranikiem | woda + olej, woda + heksan |
| **Krystalizacja / odparowanie** | jednorodna (ciało stałe w cieczy) | różnica lotności lub zmiana rozpuszczalności z $T$ | parownica, palnik, krystalizator | odzysk $\text{NaCl}$, oczyszczanie $\text{KNO}_3$ lub $\text{CuSO}_4$ |
| **Destylacja prosta** | jednorodna (ciecz + substancja nielotna lub ciecze o $\Delta T_w > 30\,^\circ\text{C}$) | duża różnica temperatur wrzenia | kolba destylacyjna, termometr, chłodnica Liebiga, odbieralnik | odsalanie wody, woda + gliceryna |
| **Destylacja frakcyjna** | jednorodna (ciecze o zbliżonych $T_w$) | mniejsza różnica temperatur wrzenia | aparat destylacyjny z **kolumną rektyfikacyjną** | woda + etanol, destylacja ropy naftowej |
| **Ekstrakcja** | jednorodna (substancja rozpuszczona w rozpuszczalniku) | różnica rozpuszczalności substancji w dwóch niemieszających się rozpuszczalnikach | rozdzielacz | ekstrakcja jodu $\text{I}_2$ z wody do cykloheksanu |
| **Chromatografia (bibułowa, TLC)** | jednorodna (mieszanina barwników / związków organicznych) | różnica powinowactwa do fazy stacjonarnej i ruchomej (eluentu) | komora chromatograficzna, bibuła / płytka TLC, kapilara | rozdzielanie barwników z liści szpinaku |
| **Elektroforeza** | roztwory i koloidy cząstek obdarzonych ładunkiem | różnica ładunku elektrycznego i masy cząsteczkowej w polu elektrycznym | aparat do elektroforezy, żel, zasilacz | rozdzielanie białek, aminokwasów i fragmentów DNA |

```callout
kind: wskazowka
title: 'Obowiązkowe doświadczenie: ekstrakcja i chromatografia barwników roślinnych'
text: |
  1. **Ekstrakcja barwników**: utrzyj świeże liście szpinaku w moździerzu z odrobiną piasku i acetonu (lub etanolu). Niepolarne i średniopolarne barwniki roślinne przechodzą z komórek do rozpuszczalnika organicznego. Po odsączeniu resztek tkanki otrzymujesz ciemnozielony ekstrakt.
  2. **Chromatografia bibułowa**: na pasek bibuły chromatograficznej nanieś linię startową (ołówkiem – grafit nie rozpuszcza się w eluencie!) i zakrop ekstrakt. Wstaw pasek do komory z niewielką ilością niepolarnego eluentu (np. benzyny ekstrakcyjnej z dodatkiem acetonu) tak, aby linia startu znajdowała się **powyżej** lustra cieczy.
  3. **Obserwacje i wniosek**: ciecz wędruje w górę bibuły siłami kapilarnymi, unosząc barwniki z różną szybkością. Na bibule pojawiają się osobne pasma (od najwyższego): żółtopomarańczowe **karoteny** (najbardziej niepolarne – najsłabiej wiążą się z polarną celulozą bibuły), żółte **ksantofile**, niebieskozielony **chlorofil $a$** i żółtozielony **chlorofil $b$** (najbardziej polarny – wędruje najwolniej).
```

## Analiza chromatograficzna (Rf) i schematy rozdzielania krok po kroku

W chromatografii położenie każdego rozdzielonego składnika opisuje bezwymiarowy **współczynnik opóźnienia (retencji) $R_f$**:

$$
R_f = \frac{a}{b}
$$

gdzie $a$ to odległość środka plamki barwnika od linii startu, a $b$ to odległość czoła rozpuszczalnika od linii startu ($0 \le R_f \le 1$). W tych samych warunkach (ta sama faza stacjonarna, eluent i temperatura) wartość $R_f$ jest cechą charakterystyczną danej substancji i służy do jej identyfikacji.

```derivation
title: 'Przykład 1 – wyznaczanie współczynnika $R_f$ i ocena polarności barwników'
intro: 'Podczas chromatografii bibułowej ekstraktu ze szpinaku (faza stacjonarna: polarna celuloza; faza ruchoma: niepolarny heksan z małym dodatkiem acetonu) czoło rozpuszczalnika przesunęło się o $b = 8{,}0\ \text{cm}$ od linii startu. Plamka barwnika A zatrzymała się na wysokości $a_A = 7{,}6\ \text{cm}$, a barwnika B na wysokości $a_B = 2{,}8\ \text{cm}$. Oblicz $R_f$ obu barwników i wskaż, który z nich jest bardziej polarny.'
task: 'b = 8{,}0\ \text{cm},\; a_A = 7{,}6\ \text{cm},\; a_B = 2{,}8\ \text{cm} \;\longrightarrow\; R_{f,A} = ?,\; R_{f,B} = ?'
idea: 'Podziel drogę przebytej plamki każdego barwnika przez drogę czoła rozpuszczalnika, a potem oceń polarność: im mniejsze $R_f$, tym silniejsze wiązanie z polarną bibułą.'
steps:
  - eq: 'R_{f,A} = \frac{a_A}{b} = \frac{7{,}6\ \text{cm}}{8{,}0\ \text{cm}} = 0{,}95'
    op: 'Obliczamy współczynnik opóźnienia dla barwnika B'
  - eq: 'R_{f,B} = \frac{a_B}{b} = \frac{2{,}8\ \text{cm}}{8{,}0\ \text{cm}} = 0{,}35'
    op: 'Porównujemy wartości $R_f$ z polarnością obu faz'
    why: 'Polarna celuloza (bibuła) silniej przyciąga polarne cząsteczki, opóźniając ich wędrówkę z niepolarnym eluentem.'
  - eq: 'R_{f,B} < R_{f,A} \implies \text{barwnik B jest bardziej polarny niż barwnik A}'
final: 'R_{f,A} = 0{,}95, \quad R_{f,B} = 0{,}35'
result: 'Barwnik A ($R_f = 0{,}95$) to niepolarny $\beta$-karoten, natomiast barwnik B ($R_f = 0{,}35$) odpowiada bardziej polarnemu chlorofilowi $b$.'
```

```derivation
title: 'Przykład 2 – wieloetapowy schemat rozdzielania mieszaniny trzech ciał stałych'
intro: 'Zaprojektuj kolejność czynności pozwalających całkowicie rozdzielić mieszaninę opiłków żelaza ($\text{Fe}$), piasku ($\text{SiO}_2$) i chlorku sodu ($\text{NaCl}$) oraz odzyskać każdy z trzech składników w postaci suchego ciała stałego.'
task: '\text{Fe(s)} + \text{SiO}_2\text{(s)} + \text{NaCl(s)} \;\longrightarrow\; \text{Fe(s)},\;\; \text{SiO}_2\text{(s)},\;\; \text{NaCl(s)}'
idea: 'Wykorzystaj kolejno właściwości ferromagnetyczne żelaza, różnicę rozpuszczalności piasku i soli w wodzie, sączenie oraz odparowanie (krystalizację).'
steps:
  - eq: '\text{Fe(s)} + \text{SiO}_2\text{(s)} + \text{NaCl(s)} \xrightarrow{\text{magnes}} \text{Fe(s)} \;\;|\;\; \text{SiO}_2\text{(s)} + \text{NaCl(s)}'
    op: 'Oddzielamy opiłki żelaza magnesem, a pozostałość wsypujemy do zlewki z wodą destylowaną i mieszamy'
    why: 'Gdyby najpierw wlać wodę przed użyciem magnesu, mokre opiłki zlepiałyby się z piaskiem i rdzewiały.'
  - eq: '\text{SiO}_2\text{(s)} + \text{NaCl(s)} \xrightarrow{+\,\text{H}_2\text{O}} \text{SiO}_2\text{(s)} + \text{NaCl(aq)}'
    op: 'Przeprowadzamy sączenie przez bibułowy sączek'
  - eq: '\text{SiO}_2\text{(s)} + \text{NaCl(aq)} \xrightarrow{\text{sączenie}} \text{SiO}_2\text{(s) na sączku} \;\;|\;\; \text{NaCl(aq) w przesączu}'
    op: 'Przemywamy osad piasku wodą i suszymy, a przesącz odparowujemy do sucha w parownicy'
  - eq: '\text{NaCl(aq)} \xrightarrow{\text{odparowanie wody}} \text{NaCl(s)} + \text{H}_2\text{O(g)}\uparrow'
final: '\text{1. magnes} \;\to\; \text{2. rozpuszczanie w H}_2\text{O} \;\to\; \text{3. sączenie} \;\to\; \text{4. odparowanie}'
result: 'Wszystkie trzy składniki zostały odzyskane w stanie stałym wyłącznie metodami fizycznymi.'
```

```match
title: Dobierz optymalną metodę rozdzielania do podanej mieszaniny
pairs:
  - left: 'Woda i etanol ($T_w = 100\,^\circ\text{C}$ i $78\,^\circ\text{C}$, ciecze mieszające się)'
    right: 'Destylacja frakcyjna (z kolumną rektyfikacyjną)'
  - left: 'Wodny roztwór jodu ($\text{I}_2$) z zamiarem przeniesienia jodu do cykloheksanu'
    right: 'Ekstrakcja w rozdzielaczu'
  - left: 'Zawiesina węglanu wapnia ($\text{CaCO}_3$) w wodzie'
    right: 'Sączenie (filtracja)'
  - left: 'Mieszanina barwników roślinnych ze szpinaku'
    right: 'Chromatografia bibułowa lub cienkowarstwowa (TLC)'
  - left: 'Mieszanina fragmentów DNA o różnej długości w buforze'
    right: 'Elektroforeza w żelu'
```

```order
title: Kolejność etapów rozdzielania mieszaniny piasku, soli kuchennej i opiłków żelaza
task: 'Ułóż etapy w kolejności zapewniającej czyste odzyskanie wszystkich trzech składników.'
items:
  - 'Rozsypanie suchej mieszaniny i oddzielenie opiłków żelaza magnesem.'
  - 'Dodanie wody destylowanej do pozostałości i mieszanie aż do całkowitego rozpuszczenia $\text{NaCl}$.'
  - 'Odsączenie nierozpuszczalnego piasku na sączku bibułowym oraz zebranie klarownego przesączu.'
  - 'Odparowanie wody z przesączu w parownicy w celu wykrystalizowania stałego $\text{NaCl}$.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – projektowanie ekstrakcji jodu z wody'
prompt: 'W kolbie znajduje się jasnożółty wodny roztwór jodu ($\text{I}_2$). Zaproponuj metodę wydzielenia jodu z wody za pomocą cykloheksanu ($\rho = 0{,}78\ \text{g/cm}^3$, ciecz niepolarna, niemieszająca się z wodą). Wymień potrzebny sprzęt, podaj położenie obu warstw oraz opisz przewidywane obserwacje.'
hint: 'Jod ($\text{I}_2$) jest cząsteczką niepolarną – znacznie lepiej rozpuszcza się w niepolarnym cykloheksanie niż w polarnej wodzie. Porównaj gęstości obu cieczy.'
idea: 'Zastosuj ekstrakcję ciecz–ciecz w rozdzielaczu, określ położenie warstw na podstawie gęstości i wskaż zmianę barwy obu faz.'
steps:
  - text: '**Metoda i sprzęt**: ekstrakcja w **rozdzielaczu** z korkiem i kranikiem (umieszczonym w pierścieniu na statywie) oraz dwie zlewki do odbioru warstw.'
  - text: '**Przebieg**: wlej wodny roztwór jodu i cykloheksan do rozdzielacza, zamknij korkiem, energicznie wytrząsaj (co chwilę odpowietrzając kranikiem skierowanym w górę) i odstaw do rozwarstwienia.'
  - text: '**Położenie warstw**: woda ($\rho = 1{,}00\ \text{g/cm}^3$) tworzy warstwę **dolną**, a cykloheksan ($\rho = 0{,}78\ \text{g/cm}^3$) tworzy warstwę **górną**.'
  - text: '**Obserwacje**: dolna warstwa wodna wyraźnie blednie (odbarwia się), natomiast górna warstwa cykloheksanu zabarwia się intensywnie na **fioletowo** (niepolarny $\text{I}_2$ przeszedł do fazy organicznej).'
final: '\text{Ekstrakcja w rozdzielaczu: warstwa dolna – woda, warstwa górna – fioletowy roztwór } \text{I}_2 \text{ w cykloheksanie}'
```

```reveal
title: 'Zadanie 2 – identyfikacja roztworu właściwego, koloidu i zawiesiny'
prompt: 'Masz trzy nieopisane zlewki: w jednej znajduje się wodny roztwór chlorku sodu ($\text{NaCl}$), w drugiej rozcieńczony wodny zol białka jaja, a w trzeciej mieszanina drobno zmielonej kredy ($\text{CaCO}_3$) z wodą. Zaprojektuj dwuetapową procedurę z użyciem wyłącznie wskaźnika laserowego oraz zestawu do sączenia, która jednoznacznie rozpozna zawartość każdej zlewki.'
hint: 'Zastanów się, co zatrzyma zwykły sączek bibułowy oraz w której z dwóch pozostałych cieczy pojawi się efekt Tyndalla.'
idea: 'Najpierw oddziel zawiesinę przez sączenie (tylko ona zostawi biały osad na sączku), a dwie pozostałe klarowne ciecze zbadaj wiązką lasera (efekt Tyndalla).'
steps:
  - text: '**Etap 1 (sączenie)**: przesącz niewielkie próbki z każdej zlewki przez osobne sączki bibułowe. Tylko **zawiesina kredy** pozostawi na sączku biały osad (cząstki $> 10^{-7}\ \text{m}$); pozostałe dwie próbki przejdą bez zmian.'
  - text: '**Etap 2 (efekt Tyndalla)**: przepuść wąską wiązkę światła laserowego z boku przez dwie pozostałe zlewki w zaciemnionym miejscu.'
  - text: '**Rozpoznanie**: w próbce z wyraźną świetlistą smugą (stożkiem Tyndalla) znajduje się **koloid białka**, a w próbce, w której wiązka jest niewidoczna – **roztwór właściwy $\text{NaCl}$**.'
final: '\text{Osad na sączku} \to \text{zawiesina}; \quad \text{efekt Tyndalla} \to \text{koloid}; \quad \text{brak efektu} \to \text{roztwór właściwy}'
```

```reveal
title: 'Zadanie 3 – rozdzielenie mieszaniny kredy i wodnego roztworu $\text{CuSO}_4$'
prompt: 'Zaprojektuj doświadczenie pozwalające rozdzielić mieszaninę niejednorodną nierozpuszczalnego węglanu wapnia ($\text{CaCO}_3$) i błękitnego wodnego roztworu siarczanu(VI) miedzi(II) ($\text{CuSO}_4$) tak, aby otrzymać osobno suchą kredę i stałe kryształy soli miedzi.'
hint: 'Najpierw oddziel fazę stałą od ciekłej, a pamiętaj też o przemyciu osadu, aby zmyć z niego resztki błękitnego roztworu!'
idea: 'Zastosuj sączenie do rozdzielenia fazy stałej od roztworu, a następnie krystalizację (odparowanie wody) z błękitnego przesączu.'
steps:
  - text: '**Etap 1 – sączenie**: wlej mieszaninę ostrożnie po bagietce na lejek wyłożony sączkiem bibułowym. Biały osad $\text{CaCO}_3$ zatrzyma się na sączku, a błękitny roztwór $\text{CuSO}_4$ spłynie do kolby jako przesącz.'
  - text: '**Etap 2 – przemywanie i suszenie osadu**: przemyj osad na sączku niewielką ilością wody destylowanej (aby usunąć resztki roztworu $\text{CuSO}_4$) i wysusz – otrzymasz czysty $\text{CaCO}_3$.'
  - text: '**Etap 3 – krystalizacja**: przelej błękitny przesącz do parownicy i powoli odparuj wodę (lub zatęż roztwór i pozostaw do ochłodzenia), aby wykrystalizować niebieskie kryształy hydratu $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$.'
final: '\text{Sączenie (z przemyciem osadu)} \;\longrightarrow\; \text{krystalizacja z przesączu}'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – układy dyspersyjne, emulsje i rozdzielanie mieszanin'
questions:
  - question: 'Który z poniższych układów wykazuje efekt Tyndalla, ale przechodzi bez zatrzymania przez zwykły sączek bibułowy?'
    options:
      - text: 'Wodny roztwór glukozy'
        feedback: 'To roztwór właściwy – jego cząsteczki ($< 1\ \text{nm}$) są zbyt małe, by rozpraszać światło widzialne.'
      - text: 'Zawiesina piasku w wodzie'
        feedback: 'Ziarna piasku są większe niż pory sączka i zostają na bibule.'
      - text: 'Wodny zol białka jaja'
        correct: true
      - text: 'Mieszanina wody i oleju przed wstrząśnięciem'
        feedback: 'Rozwarstwione ciecze tworzą dwie makroskopowe warstwy, a nie koloid przechodzący jednorodnie przez sączek.'
    explanation: 'Cząstki koloidalne ($10^{-9}$–$10^{-7}\ \text{m}$) są na tyle duże, że rozpraszają światło (efekt Tyndalla), lecz zbyt małe, aby zatrzymał je zwykły sączek bibułowy.'
  - question: 'Na czym polega proces peptyzacji?'
    options:
      - text: 'Na nieodwracalnym ścięciu białka pod wpływem wysokiej temperatury.'
        feedback: 'To denaturacja (koagulacja nieodwracalna), której nie można cofnąć.'
      - text: 'Na przejściu świeżo skoagulowanego żelu lub osadu z powrotem w zol (np. po dolaniu wody po wysaleniu).'
        correct: true
      - text: 'Na rozdzieleniu mieszaniny cieczy w kolumnie rektyfikacyjnej.'
        feedback: 'To destylacja frakcyjna.'
      - text: 'Na tworzeniu wiązań peptydowych między aminokwasami.'
        feedback: 'Podobieństwo nazw bywa mylące – to reakcja kondensacji, a nie peptyzacja koloidu!'
    explanation: 'Peptyzacja jest procesem odwrotnym do koagulacji odwracalnej: cząstki żelu lub osadu rozpraszają się ponownie, tworząc ciekły zol.'
  - question: 'Dlaczego dodanie płynu do naczyń lub żółtka jaja stabilizuje mieszaninę oleju z wodą?'
    options:
      - text: 'Ponieważ emulgator reaguje chemicznie z olejem, zamieniając go w wodę.'
        feedback: 'Tworzenie emulsji to proces fizyczny, a nie reakcja zamiany oleju w wodę.'
      - text: 'Ponieważ cząsteczki emulgatora mają część hydrofilową i hydrofobową, dzięki czemu otaczają kropelki oleju i utrudniają ich zlewanie się.'
        correct: true
      - text: 'Ponieważ emulgator zwiększa gęstość oleju dokładnie do gęstości wody.'
        feedback: 'Stabilizacja wynika z obniżenia napięcia międzyfazowego i bariery na powierzchni kropelek, a nie z samego wyrównania gęstości.'
      - text: 'Ponieważ emulgator przekształca emulsję w roztwór właściwy o cząstkach $< 1\ \text{nm}$.'
        feedback: 'Emulsja nadal pozostaje układem heterogenicznym (kropelki są dużo większe niż $1\ \text{nm}$).'
    explanation: 'Amfifilowe cząsteczki emulgatora (np. lecytyny, detergentów) kierują niepolarne ogonki w stronę oleju, a polarne główki w stronę wody, tworząc barierę ochronną wokół kropelek.'
  - question: 'Która metoda rozdzielania wykorzystuje różnicę rozpuszczalności tej samej substancji w dwóch niemieszających się ze sobą rozpuszczalnikach?'
    options:
      - text: 'Destylacja frakcyjna'
        feedback: 'Destylacja wykorzystuje różnicę temperatur wrzenia.'
      - text: 'Ekstrakcja'
        correct: true
      - text: 'Dekantacja'
        feedback: 'Dekantacja wykorzystuje różnicę gęstości i sedymentację ciała stałego w cieczy.'
      - text: 'Elektroforeza'
        feedback: 'Elektroforeza wykorzystuje ruch cząstek obdarzonych ładunkiem w polu elektrycznym.'
    explanation: 'Ekstrakcja polega na wymywaniu (przenoszeniu) wybranego składnika z jednej fazy do drugiego, niemieszającego się z nią rozpuszczalnika, w którym składnik ten rozpuszcza się znacznie lepiej.'
  - question: 'Podczas chromatografii bibułowej czoło rozpuszczalnika przebyło $10{,}0\ \text{cm}$, a badany barwnik $4{,}5\ \text{cm}$ od linii startu. Ile wynosi jego współczynnik $R_f$?'
    options:
      - text: '$2{,}22$'
        feedback: 'Współczynnik $R_f$ nigdy nie może być większy od $1$ – w liczniku stoi droga plamki, a w mianowniku droga czoła rozpuszczalnika.'
      - text: '$0{,}45$'
        correct: true
      - text: '$5{,}5\ \text{cm}$'
        feedback: '$R_f$ jest ilorazem (liczbą bezwymiarową), a nie różnicą odległości.'
      - text: '$45$'
        feedback: 'Współczynnika $R_f$ nie podaje się standardowo w procentach, tylko jako ułamek z przedziału $[0; 1]$.'
    explanation: 'Z definicji $R_f = \frac{a}{b} = \frac{4{,}5\ \text{cm}}{10{,}0\ \text{cm}} = 0{,}45$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - Roztwory właściwe ($< 10^{-9}\ \text{m}$, homogeniczne), koloidy ($10^{-9}$–$10^{-7}\ \text{m}$, efekt Tyndalla) i zawiesiny ($> 10^{-7}\ \text{m}$, sedymentacja i zatrzymywanie na sączku) różnią się rozmiarem rozproszonych cząstek.
  - Koloidy występują jako ciekłe **zole** i usieciowane **żele**; koagulacja odwracalna (np. wysalanie) daje się cofnąć przez **peptyzację**, w przeciwieństwie do koagulacji nieodwracalnej (denaturacji).
  - **Emulsje** (O/W oraz W/O) to układy heterogeniczne dwóch niemieszających się cieczy stabilizowane amfifilowymi **emulgatorami**.
  - Dobór metody rozdzielania opiera się na różnicach właściwości fizycznych: sączenie i dekantacja dla mieszanin niejednorodnych; krystalizacja, destylacja prosta/frakcyjna, ekstrakcja, chromatografia ($R_f = a/b$) i elektroforeza dla roztworów właściwych i koloidów.
```
