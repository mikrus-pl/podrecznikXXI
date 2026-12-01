---
title: Ciśnienie krwi i zdrowe serce
requirements: ["III.4.5", "III.4.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, co oznaczają ciśnienie skurczowe i rozkurczowe,'
  - 'przedstawisz zasady prawidłowego pomiaru ciśnienia tętniczego i zastosujesz je, mierząc ciśnienie,'
  - 'opiszesz, jak powstają miażdżyca i zawał serca oraz dlaczego nadciśnienie jest groźne,'
  - 'podasz zasady profilaktyki chorób układu krążenia.'
keywords: [ciśnienie tętnicze, ciśnienie skurczowe, ciśnienie rozkurczowe, mmHg, ciśnieniomierz, mankiet, nadciśnienie tętnicze, miażdżyca, blaszka miażdżycowa, zakrzep, zawał serca, profilaktyka]
---

## „Sto dwadzieścia na osiemdziesiąt”

Podczas bilansu zdrowia pielęgniarka zakłada Ani na ramię mankiet. Aparat cicho szumi, mankiet mocno ściska rękę, a po chwili na ekranie pojawiają się dwie liczby: 118 i 76. „Wynik prawidłowy” – mówi pielęgniarka.

Co oznaczają te liczby i dlaczego są dwie? Na tej lekcji się tego dowiesz. Zobaczysz też, dlaczego lekarze chcą je znać także u osób, które czują się zupełnie zdrowe.

## Dwie liczby, dwa momenty pracy serca

Pamiętasz, że serce pracuje rytmicznie: komory kurczą się i rozkurczają. Przy każdym skurczu lewa komora wtłacza krew do aorty, a stamtąd do tętnic. Krew napiera wtedy na ściany tętnic najmocniej.

To najwyższe ciśnienie nazywamy **ciśnieniem skurczowym**. U zdrowej osoby w spoczynku wynosi ono zwykle około 120 mmHg.

Potem komora się rozkurcza i napełnia krwią. Ciśnienie w tętnicach spada, ale nie do zera. Sprężyste ściany tętnic, rozciągnięte przy skurczu, wracają do kształtu i dalej popychają krew.

To najniższe ciśnienie między skurczami nazywamy **ciśnieniem rozkurczowym**. W spoczynku wynosi zwykle około 80 mmHg.

```callout
kind: definicja
title: Ciśnienie tętnicze krwi
text: '**Ciśnienie tętnicze** mówi, jak mocno krew napiera na ściany tętnic. **Ciśnienie skurczowe** to jego najwyższa wartość – w chwili skurczu komór. **Ciśnienie rozkurczowe** to wartość najniższa – w czasie rozkurczu. Zapisujemy je jako dwie liczby, np. 120/80 mmHg („sto dwadzieścia na osiemdziesiąt”).'
```

Skrót **mmHg** to milimetry słupa rtęci. Dawne ciśnieniomierze miały rurkę z rtęcią. Ciśnienie 120 mmHg podnosiło w niej rtęć o 120 milimetrów, czyli o 12 centymetrów. Dziś aparaty są elektroniczne, ale jednostka została.

## Jak aparat odczytuje ciśnienie?

Aparat nie ma czujnika w tętnicy. Odczytuje ciśnienie pośrednio – ściskając tętnicę ramienną mankietem. Zobacz, co dzieje się pod mankietem.

```scene
model: biologia/pomiar-cisnienia
title: Pomiar ciśnienia krok po kroku
caption: 'Schemat: kształt fali tętna i tempo wypuszczania powietrza są umowne. Suwakiem ustawisz ciśnienie w mankiecie, a przycisk „Zmierz” wykona pomiar jak aparat automatyczny.'
height: 480
start: steps
params: { widok: pomiar, mankiet: 180, skurczowe: 120, rozkurczowe: 80, tetno: 72, wynik: false }
steps:
  - title: Mankiet zamyka tętnicę
    text: 'Aparat pompuje mankiet do około 180 mmHg. To więcej niż ciśnienie skurczowe, więc mankiet zaciska **tętnicę ramienną**. Krew nie przepływa dalej, do przedramienia.'
    state: { widok: pomiar, mankiet: 180, wynik: false }
    focus: mankiet
  - title: Pierwsze przeciśnięcie
    text: 'Powietrze powoli uchodzi. Gdy ciśnienie w mankiecie spadnie tuż poniżej skurczowego, krew przeciska się pod nim – ale tylko w szczycie każdego skurczu serca. Tętnica pulsuje.'
    state: { widok: pomiar, mankiet: 115, wynik: false }
    focus: tetnica-ramienna
  - title: Pulsowanie znika
    text: 'Gdy ciśnienie w mankiecie spadnie poniżej rozkurczowego, tętnica jest otwarta cały czas. Krew płynie równo i pulsowanie pod mankietem znika.'
    state: { widok: pomiar, mankiet: 70, wynik: false }
  - title: Pomiar automatyczny
    text: 'Naciśnij **Zmierz**. Na wykresie różowa fala to ciśnienie krwi w tętnicy, a limonkowa linia – ciśnienie w mankiecie. Żółte kreski to uderzenia, które wyczuł aparat.'
    state: { widok: pomiar, mankiet: 180, wynik: false }
    focus: wykres
  - title: Odczyt
    text: 'Pierwsze wyczute uderzenie wyznacza **ciśnienie skurczowe**, ostatnie – **rozkurczowe**. Aparat podaje też tętno, bo przy okazji policzył uderzenia serca.'
    state: { widok: pomiar, mankiet: 180, wynik: true }
    focus: skurczowe
  - title: Twoja kolej
    text: 'Przesuwaj suwak **Ciśnienie w mankiecie**. Znajdź najwyższą wartość, przy której tętnica już pulsuje, i najniższą, przy której jeszcze pulsuje. Porównaj je z odczytem aparatu.'
    state: { widok: pomiar, mankiet: 180, wynik: false }
parts:
  - id: mankiet
    name: Mankiet
    text: 'Opaska z poduszką powietrzną owinięta wokół ramienia. Napompowana ściska ramię razem z tętnicą ramienną.'
  - id: tetnica-ramienna
    name: Tętnica ramienna
    text: 'Biegnie wzdłuż wewnętrznej strony ramienia. Pod mankietem może być zamknięta, pulsować albo być stale otwarta. Zależy to od tego, czy ciśnienie w mankiecie jest wyższe od skurczowego, mieści się między skurczowym a rozkurczowym, czy jest niższe od rozkurczowego.'
  - id: aparat
    name: Ciśnieniomierz
    text: 'Pompuje mankiet, a potem powoli wypuszcza powietrze. Wyczuwa drgania ściany tętnicy i na tej podstawie podaje ciśnienie skurczowe, rozkurczowe i tętno.'
  - id: wykres
    name: Wykres pomiaru
    text: 'Różowa fala – ciśnienie krwi w tętnicy, które rośnie przy każdym skurczu serca. Limonkowa linia – ciśnienie w mankiecie, które powoli spada.'
  - id: skurczowe
    name: Ciśnienie skurczowe
    text: 'Najwyższe ciśnienie krwi – w chwili skurczu komór. Przy pomiarze: ciśnienie w mankiecie, przy którym tętnica zaczyna pulsować.'
  - id: rozkurczowe
    name: Ciśnienie rozkurczowe
    text: 'Najniższe ciśnienie krwi – w czasie rozkurczu. Przy pomiarze: ciśnienie w mankiecie, przy którym pulsowanie znika.'
controls:
  - { id: mankiet, label: Ciśnienie w mankiecie, type: slider, min: 0, max: 200, step: 5, value: 180, unit: " mmHg" }
```

## Jak prawidłowo zmierzyć ciśnienie?

Ciśnienie zmienia się z minuty na minutę. Rośnie po wysiłku, przy zdenerwowaniu, po kawie, a nawet podczas rozmowy. Żeby wynik coś znaczył, trzeba mierzyć zawsze w ten sam, spokojny sposób.

```steps
title: Zasady prawidłowego pomiaru
steps:
  - icon: ☕
    title: Pół godziny wcześniej
    text: 'Nie biegaj, nie pij kawy ani napojów energetycznych. Skorzystaj z toalety – pełny pęcherz podnosi ciśnienie.'
  - icon: 🪑
    title: Pięć minut spokoju
    text: 'Usiądź na krześle z oparciem. Stopy postaw płasko na podłodze, nie zakładaj nogi na nogę. Odpocznij w ciszy przez 5 minut.'
  - icon: 💪
    title: Mankiet na gołe ramię
    text: 'Załóż mankiet na odsłonięte ramię, 2–3 cm nad zgięciem łokcia. Podwinięty, ciasny rękaw ściskałby ramię i fałszował wynik. Mankiet musi pasować do obwodu ramienia – za mały zawyża wynik.'
  - icon: 🫀
    title: Ręka na wysokości serca
    text: 'Połóż rękę swobodnie na stole, dłonią do góry, tak żeby mankiet był na wysokości serca.'
  - icon: 🤫
    title: Bez ruchu i bez rozmowy
    text: 'Podczas pomiaru siedź spokojnie, nie mów i nie ruszaj ręką.'
  - icon: 📝
    title: Dwa pomiary i zapis
    text: 'Zmierz dwa razy w odstępie 1–2 minut i oblicz średnią. Zapisz datę, godzinę, ciśnienie i tętno.'
done: Mogę mierzyć
```

### Pomiar w parach

Jeśli w klasie jest automatyczny ciśnieniomierz naramienny, zmierzcie ciśnienie w parach. Jedna osoba jest badana, druga pilnuje zasad i zapisuje wyniki. Potem zamieńcie się rolami.

| | ciśnienie skurczowe [mmHg] | ciśnienie rozkurczowe [mmHg] | tętno [na minutę] |
|---|---|---|---|
| pomiar 1 | | | |
| pomiar 2 (po 1–2 minutach) | | | |
| średnia | | | |

Jeśli dwa pomiary różnią się o więcej niż kilka mmHg, sprawdź, czy nie złamano którejś zasady. Odpocznij i zmierz jeszcze raz. Pojedynczy wysoki wynik nie oznacza choroby – ciśnienie może wzrosnąć np. ze zdenerwowania samym pomiarem.

```order
task: Ułóż czynności przy pomiarze ciśnienia w kolejności.
items:
  - 'Przez pół godziny nie biegam i nie piję kawy.'
  - 'Siadam na krześle z oparciem, stopy stawiam płasko na podłodze i odpoczywam 5 minut.'
  - 'Zakładam mankiet na gołe ramię, 2–3 cm nad zgięciem łokcia.'
  - 'Kładę rękę na stole tak, żeby mankiet był na wysokości serca.'
  - 'Włączam aparat i siedzę bez ruchu i bez rozmowy.'
  - 'Po 1–2 minutach mierzę drugi raz i zapisuję średnią.'
```

## Jakie wartości są prawidłowe?

U dorosłych lekarze oceniają ciśnienie mierzone w spoczynku tak:

| ciśnienie (mmHg) | ocena |
|---|---|
| poniżej 120/80 | optymalne |
| od 120/80 do 139/89 | prawidłowe – im bliżej górnej granicy, tym ważniejszy zdrowy styl życia |
| 140/90 i więcej w kilku pomiarach | nadciśnienie tętnicze – potrzebna wizyta u lekarza |

U dzieci i nastolatków prawidłowe ciśnienie zależy od wieku, płci i wzrostu. Wynik ocenia lekarz, porównując go z tabelami dla rówieśników. Dlatego ciśnienie mierzy się w czasie bilansów zdrowia.

```callout
kind: uwaga
title: Nadciśnienie zwykle nie boli
text: 'Podwyższone ciśnienie przez wiele lat może nie dawać żadnych objawów. Mimo to cały czas uszkadza ściany tętnic, a serce musi pracować ciężej. Dlatego ciśnienie warto mierzyć regularnie, a nie tylko wtedy, gdy coś dolega.'
```

## Miażdżyca i zawał – co dzieje się w tętnicy?

Najczęstszą przyczyną chorób serca jest **miażdżyca**. To choroba ścian tętnic, która rozwija się powoli, przez dziesiątki lat. Zobacz jej kolejne etapy w tętnicy, która doprowadza krew do mięśnia sercowego.

```scene
model: biologia/pomiar-cisnienia
title: Od zdrowej tętnicy do zawału
caption: 'Przekrój podłużny tętnicy wieńcowej – schemat bez zachowania skali. W rzeczywistości te zmiany narastają latami.'
height: 460
start: steps
params: { widok: tetnica, etap: 0 }
steps:
  - title: Zdrowa tętnica
    text: 'Ściana jest gładka i sprężysta, a światło tętnicy (jej wnętrze, którym płynie krew) – szerokie. Krew swobodnie dopływa do **mięśnia sercowego** i niesie mu tlen.'
    state: { widok: tetnica, etap: 0 }
    focus: sciana
  - title: Złogi w ścianie
    text: 'Gdy we krwi jest za dużo cholesterolu, a ściana tętnicy jest uszkodzona, np. przez dym tytoniowy albo wysokie ciśnienie, w ścianie odkładają się **złogi tłuszczu**.'
    state: { widok: tetnica, etap: 1 }
    focus: zlogi
  - title: Blaszka miażdżycowa
    text: 'Złogi narastają i twardnieją. Powstaje **blaszka miażdżycowa**, która zwęża tętnicę. Przy wysiłku do mięśnia sercowego dopływa za mało krwi – może pojawić się ból w klatce piersiowej.'
    state: { widok: tetnica, etap: 2 }
    focus: blaszka
  - title: Zakrzep i zawał
    text: 'Blaszka może pęknąć. W tym miejscu krew krzepnie i powstaje **zakrzep**, który zamyka tętnicę. Część mięśnia sercowego za zakrzepem zostaje bez tlenu i obumiera. To **zawał serca**.'
    state: { widok: tetnica, etap: 3 }
    focus: zakrzep
  - title: Twoja kolej
    text: 'Przesuwaj suwak **Etap**. Na którym etapie przepływ krwi jest już mniejszy, choć tętnica nie jest jeszcze zamknięta?'
    state: { widok: tetnica, etap: 0 }
parts:
  - id: sciana
    name: Ściana tętnicy
    text: 'Gruba i sprężysta. Jej wewnętrzna warstwa jest gładka, dzięki czemu krew płynie bez przeszkód.'
  - id: zlogi
    name: Złogi tłuszczu
    text: 'Cholesterol i inne tłuszcze odkładające się w ścianie tętnicy. To początek miażdżycy – przez lata niczego nie czuć.'
  - id: blaszka
    name: Blaszka miażdżycowa
    text: 'Stwardniałe złogi, które wpuklają się do wnętrza tętnicy i zwężają ją. Tętnica traci też sprężystość.'
  - id: zakrzep
    name: Zakrzep
    text: 'Skrzep krwi powstały w miejscu pękniętej blaszki. Może całkowicie zamknąć tętnicę.'
  - id: miesien-sercowy
    name: Mięsień sercowy
    text: 'Pracuje bez przerwy, więc potrzebuje stałego dopływu tlenu. Dostaje go z tętnic wieńcowych. Bez tlenu jego komórki obumierają po kilkudziesięciu minutach.'
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

Ten sam mechanizm działa w innych narządach. Gdy zakrzep zamknie tętnicę w mózgu, dochodzi do **udaru mózgu**.

**Nadciśnienie tętnicze** i miażdżyca nasilają się nawzajem. Wysokie ciśnienie uszkadza wewnętrzną warstwę tętnic, więc złogi łatwiej się w niej odkładają. Z kolei tętnice zwężone i usztywnione przez miażdżycę podnoszą ciśnienie. Serce, które latami pompuje krew pod zbyt wysokim ciśnieniem, przeciąża się.

```callout
kind: uwaga
title: Objawy zawału – dzwoń pod 112
text: 'Typowy objaw to silny, gniotący albo piekący ból za mostkiem, który nie mija po kilku minutach. Może promieniować do lewej ręki, szyi lub żuchwy. Często towarzyszą mu duszność, zimny pot i lęk. Gdy ktoś ma takie objawy, od razu zadzwoń pod numer **112**. W zawale liczy się każda minuta – im szybciej lekarze udrożnią tętnicę, tym więcej mięśnia sercowego ocaleje.'
```

## Jak dbać o serce i naczynia?

Na miażdżycę i nadciśnienie chorują głównie dorośli. Zmiany w tętnicach zaczynają się jednak już w młodości. Wtedy też kształtują się nawyki, które je spowalniają. Każda zasada działa przez konkretny mechanizm.

| zasada | dlaczego działa |
|---|---|
| **Ruch** – co najmniej godzina umiarkowanego wysiłku dziennie | Serce staje się silniejsze i w spoczynku bije wolniej. Ruch obniża ciśnienie i poprawia skład tłuszczów we krwi. |
| **Mniej soli** – mniej chipsów, słonych przekąsek i gotowych dań | Sól zatrzymuje wodę w organizmie. Krwi w naczyniach jest więcej, więc ciśnienie rośnie. |
| **Mniej tłuszczów zwierzęcych i słodyczy, więcej warzyw, owoców, ryb i pełnych ziaren** | Mniej cholesterolu odkłada się w ścianach tętnic. Błonnik z warzyw i pełnych ziaren pomaga obniżyć jego poziom. |
| **Prawidłowa masa ciała** | Nadmiar tkanki tłuszczowej podnosi ciśnienie i sprzyja cukrzycy, która także uszkadza naczynia. |
| **Bez dymu tytoniowego** – także biernego | Składniki dymu uszkadzają wewnętrzną warstwę tętnic. Nikotyna zwęża naczynia i przyspiesza bicie serca. |
| **Sen i odpoczynek** | Przewlekły stres i niewyspanie podnoszą ciśnienie. |
| **Badania kontrolne** – pomiar ciśnienia, a u dorosłych także cholesterolu i cukru we krwi | Pozwalają wykryć zmiany, zanim pojawią się objawy. |

Jak wysiłek wpływa na tętno i oddech, sprawdzisz w lekcji [Laboratorium: wysiłek, tętno i oddechy](/lekcja/pp2025-sp-7-biologia/wysilek-tetno-oddech).

## Poćwicz

```reveal
title: Zadanie 1 – znajdź błędy w pomiarze
prompt: 'Bartek wbiegł do gabinetu po lekcji WF-u. Od razu usiadł, założył nogę na nogę, nałożył mankiet na rękaw bluzy i podczas pomiaru opowiadał koledze o meczu. Aparat pokazał 142/88 mmHg. Wypisz błędy, które popełnił Bartek, i oceń, czy ten wynik oznacza nadciśnienie.'
hint: 'Porównaj zachowanie Bartka z zasadami: odpoczynek, pozycja ciała, mankiet, rozmowa.'
answer: 'Błędy: brak 5 minut odpoczynku po wysiłku, noga założona na nogę, mankiet na rękawie zamiast na gołym ramieniu, rozmowa w czasie pomiaru. Każdy z nich może podnieść wynik. Ten pomiar nie świadczy o nadciśnieniu. Bartek powinien odpocząć, zmierzyć ciśnienie zgodnie z zasadami dwa razy i obliczyć średnią.'
```

```reveal
title: Zadanie 2 – średnia z dwóch pomiarów
prompt: 'Zuzanna zmierzyła ciśnienie dwa razy w odstępie 2 minut: 126/84 mmHg i 118/78 mmHg. Oblicz średnie ciśnienie skurczowe i rozkurczowe.'
parts:
  - label: 'a) Ciśnienie skurczowe'
    task: '\frac{126 + 118}{2}'
    idea: 'Dodaj oba wyniki ciśnienia skurczowego i podziel sumę przez $2$.'
    steps:
      - eq: '126 + 118 = 244'
        op: 'Dzielimy przez $2$'
      - eq: '244 : 2 = 122'
    final: '\frac{126 + 118}{2} = 122\ \text{mmHg}'
  - label: 'b) Ciśnienie rozkurczowe'
    task: '\frac{84 + 78}{2}'
    idea: 'Tak samo: dodaj oba wyniki ciśnienia rozkurczowego i podziel przez $2$.'
    steps:
      - eq: '84 + 78 = 162'
        op: 'Dzielimy przez $2$'
      - eq: '162 : 2 = 81'
    final: '\frac{84 + 78}{2} = 81\ \text{mmHg}'
result: 'Średni wynik Zuzanny to **122/81 mmHg**.'
```

## Sprawdź się

```quiz
title: Ciśnienie krwi i zdrowe serce
questions:
  - question: Co oznacza pierwsza, większa liczba w wyniku 120/80 mmHg?
    options:
      - { text: 'ciśnienie skurczowe – w chwili skurczu komór', correct: true }
      - { text: 'ciśnienie rozkurczowe – w czasie rozkurczu', feedback: 'Ciśnienie rozkurczowe jest niższe – to druga liczba.' }
      - { text: 'liczbę uderzeń serca na minutę', feedback: 'Tętno aparat podaje osobno. Obie liczby w zapisie 120/80 to ciśnienie.' }
  - question: Dlaczego podczas pomiaru mankiet ma być na wysokości serca?
    options:
      - { text: 'Gdy ręka jest niżej albo wyżej, wynik wychodzi zawyżony albo zaniżony.', correct: true }
      - { text: 'Bo tylko na tej wysokości tętnica ramienna ma tętno.', feedback: 'Tętno jest w całej tętnicy. Chodzi o to, żeby wynik nie zmieniał się od ułożenia ręki.' }
      - { text: 'Żeby mankiet nie zsunął się z ramienia.', feedback: 'Mankiet trzyma się dzięki zapięciu. Wysokość ręki wpływa na sam wynik pomiaru.' }
  - question: 'Zaznacz wszystkie błędy, które mogą zawyżyć wynik pomiaru.'
    multiple: true
    options:
      - { text: 'pomiar zaraz po biegu', correct: true }
      - { text: 'rozmowa w czasie pomiaru', correct: true }
      - { text: 'za mały mankiet', correct: true }
      - { text: 'pięć minut odpoczynku w pozycji siedzącej przed pomiarem', feedback: 'Odpoczynek to zasada prawidłowego pomiaru, a nie błąd.' }
  - question: Jak dochodzi do zawału serca?
    options:
      - { text: 'Zakrzep zamyka tętnicę wieńcową i część mięśnia sercowego zostaje bez tlenu.', correct: true }
      - { text: 'Serce bije za szybko podczas wysiłku.', feedback: 'Szybsze bicie serca przy wysiłku to prawidłowa reakcja. Zawał to skutek zamknięcia tętnicy wieńcowej.' }
      - { text: 'Do serca dopływa za dużo krwi.', feedback: 'Jest odwrotnie – do części mięśnia sercowego krew przestaje dopływać.' }
  - question: Dlaczego jedzenie dużej ilości soli sprzyja nadciśnieniu?
    options:
      - { text: 'Sól zatrzymuje wodę w organizmie, więc krwi w naczyniach jest więcej.', correct: true }
      - { text: 'Sól odkłada się w ścianach tętnic jak cholesterol.', feedback: 'W ścianach tętnic odkładają się tłuszcze. Sól działa przez zatrzymywanie wody.' }
      - { text: 'Sól przyspiesza bicie serca tak jak nikotyna.', feedback: 'Nikotyna przyspiesza bicie serca. Sól podnosi ciśnienie, bo zatrzymuje wodę.' }
```

## Podsumowanie

- **Ciśnienie skurczowe** to najwyższe ciśnienie krwi w tętnicach – w chwili skurczu komór. **Rozkurczowe** – najniższe, w czasie rozkurczu. Zapisujemy je np. jako 120/80 mmHg.
- Ciśnieniomierz ściska tętnicę ramienną mankietem. Pierwsze pulsowanie przy wypuszczaniu powietrza wyznacza ciśnienie skurczowe, a jego zanik – rozkurczowe.
- Prawidłowy pomiar: bez wysiłku i kawy przed badaniem, 5 minut odpoczynku na siedząco, mankiet na gołym ramieniu na wysokości serca, bez ruchu i rozmowy, dwa pomiary i średnia.
- **Miażdżyca** to odkładanie się złogów tłuszczu w ścianach tętnic. Blaszka zwęża tętnicę, a zakrzep na pękniętej blaszce może ją zamknąć – w sercu powoduje to **zawał**. **Nadciśnienie** długo nie boli, ale uszkadza tętnice i przeciąża serce.
- Serce i naczynia chronią: ruch, mało soli i tłuszczów zwierzęcych, dużo warzyw, prawidłowa masa ciała, życie bez dymu tytoniowego, sen i regularne pomiary ciśnienia.
