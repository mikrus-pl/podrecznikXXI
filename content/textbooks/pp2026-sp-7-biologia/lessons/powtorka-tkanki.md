---
title: "Powtórka: od tkanki do układu narządów"
requirements: ["2.2", "2.3", "2.4"]
minutes: 45
status: szkic
goals:
  - 'porównasz budowę, funkcje i miejsca występowania 7 podstawowych tkanek człowieka,'
  - 'utrwalisz położenie i główne zadania 13 najważniejszych narządów oraz przypiszesz je do układów,'
  - 'uporządkujesz poziomy budowy organizmu i uzasadnisz, że człowiek działa jak funkcjonalna całość,'
  - 'sprawdzisz swoją gotowość przed sprawdzianem z rozdziału 2.'
keywords: [powtórka, tkanki zwierzęce, nabłonek, tkanka mięśniowa, tkanka kostna, tkanka chrzęstna, tkanka tłuszczowa, krew, tkanka nerwowa, narządy, układy narządów, organizm]
---

## Siedem tkanek człowieka – kompletna ściąga porównawcza

Zanim zajrzysz do ściągi, sprawdź, czy rozpoznasz cztery tkanki pod mikroskopem bez podpisu.

```scene
model: biologia/mikroskop-tkanek
title: Rozpoznaj tkankę bez podpisu
caption: 'Każdy preparat ma dwa kroki: najpierw samodzielnie wybierasz nazwę tkanki pod obrazem (scena powie, czy masz rację), potem krok „Sprawdź” pokazuje odpowiedź z podpisami. Barwnik zmienia kolor, a kształt komórek zostaje. Wycinek w kółku jest ok. 3 razy węższy niż w szkolnym mikroskopie.'
height: 480
start: steps
params: { tryb: rozpoznaj, preparat: tluszczowa, zagadka: "1", obiektyw: 10, barwnik: he }
controls:
  - id: odpowiedz
    label: To jest
    type: choice
    value: ''
    options:
      - { value: nablonek, label: nabłonek }
      - { value: miesien-szkieletowy, label: m. szkieletowy }
      - { value: miesien-gladki, label: m. gładki }
      - { value: miesien-sercowy, label: m. serca }
      - { value: kosc, label: kość }
      - { value: chrzastka, label: chrząstka }
      - { value: tluszczowa, label: tłuszcz }
      - { value: krew, label: krew }
      - { value: nerwowa, label: nerwowa }
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 10
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - id: barwnik
    label: Barwnik
    type: choice
    value: he
    options: [{ value: he, label: róż i fiolet }, { value: niebieski, label: błękit }]
steps:
  - title: Preparat 1
    text: 'Duże, jasne pola leżą ciasno obok siebie. Wybierz nazwę tkanki pod obrazem. **Przypomnij:** do czego organizmowi służy ta tkanka i gdzie ją znajdziesz? Sprawdzisz w następnym kroku.'
    state: { preparat: tluszczowa, zagadka: "1", odpowiedz: '', obiektyw: 10, barwnik: he }
  - title: Preparat 1 – sprawdź
    text: 'To **tkanka tłuszczowa**: każdą komórkę wypełnia jedna kropla tłuszczu, a jądro jest zepchnięte na brzeg. Leży pod skórą oraz wokół nerek i serca – magazynuje energię, chroni przed utratą ciepła i amortyzuje narządy.'
    state: { preparat: tluszczowa, zagadka: "1", odpowiedz: tluszczowa, obiektyw: 40, barwnik: he }
  - title: Preparat 2
    text: 'Zacznij od 10×, potem przełącz na 40×. Czy drobne krążki mają jądra? Wybierz nazwę. **Przypomnij:** w jakim układzie narządów krąży ta tkanka i co przenosi?'
    state: { preparat: krew, zagadka: "2", odpowiedz: '', obiektyw: 10, barwnik: niebieski }
  - title: Preparat 2 – sprawdź
    text: 'To **krew** – tkanka o płynnej substancji międzykomórkowej (osoczu). Pływają w niej krwinki czerwone bez jądra, nieliczne krwinki białe z jądrem i płytki krwi. Krąży w sercu i naczyniach, czyli w **układzie krwionośnym**: przenosi tlen, dwutlenek węgla, pokarm, hormony i ciepło.'
    state: { preparat: krew, zagadka: "2", odpowiedz: krew, obiektyw: 40, barwnik: niebieski }
  - title: Preparat 3
    text: 'Zacznij od 4× i przybliżaj. Jak ułożone są komórki i blaszki wokół jasnych kanałów? Wybierz nazwę. **Przypomnij:** jakie trzy zadania pełni ta tkanka w organizmie?'
    state: { preparat: kosc, zagadka: "3", odpowiedz: '', obiektyw: 4, barwnik: he }
  - title: Preparat 3 – sprawdź
    text: 'To **tkanka kostna**: blaszki ułożone w kręgi (osteony) wokół kanałów z naczyniami, między nimi komórki kostne w jamkach. Buduje kości szkieletu, które podpierają ciało, chronią narządy (np. mózg w czaszce) i magazynują wapń.'
    state: { preparat: kosc, zagadka: "3", odpowiedz: kosc, obiektyw: 10, barwnik: he }
  - title: Preparat 4
    text: 'Przybliż dużą komórkę w środku pola. Ile wypustek od niej odchodzi i czy wszystkie są tak samo długie? Wybierz nazwę. **Przypomnij:** które narządy z rozdziału są zbudowane głównie z tej tkanki?'
    state: { preparat: nerwowa, zagadka: "4", odpowiedz: '', obiektyw: 10, barwnik: niebieski }
  - title: Preparat 4 – sprawdź
    text: 'To **tkanka nerwowa**: neuron z krótkimi dendrytami, które odbierają sygnały, i jednym długim aksonem, który przekazuje impuls dalej; wokół drobne komórki glejowe. Buduje mózg, rdzeń kręgowy i nerwy – narządy **układu nerwowego**. Kształt komórki pasuje do zadania, tak jak w każdej z czterech tkanek.'
    state: { preparat: nerwowa, zagadka: "4", odpowiedz: nerwowa, obiektyw: 40, barwnik: niebieski }
parts:
  - id: powiekszenie
    name: Powiększenie
    text: 'Okular razy obiektyw. Przy okularze 10× i obiektywie 40× obraz jest powiększony **400×**.'
  - id: podzialka
    name: Podziałka
    text: 'Odcinek o znanej długości. Porównaj z nim komórki: erytrocyt ma ok. 7,5 µm, komórka tłuszczowa – ok. 90 µm.'
```

Oto zestawienie siedmiu podstawowych tkanek organizmu człowieka. W budowie każdej z nich widać idealne dopasowanie kształtu i ułożenia komórek do wykonywanego zadania!

| Tkanka | Cechy budowy (kształt, ułożenie, substancja międzykomórkowa) | Główne funkcje | Przykłady występowania |
|---|---|---|---|
| **Tkanka nabłonkowa** | komórki przylegają bardzo ściśle do siebie jak kafelki; prawie brak substancji międzykomórkowej; może być jedno- lub wielowarstwowa, czasem z rzęskami | ochrona, wchłanianie substancji, wydzielanie (śluz, pot, enzymy), odbieranie bodźców | naskórek, wyściółka jamy ustnej, żołądka, jelit, dróg oddechowych, gruczoły |
| **Tkanka mięśniowa** | wydłużone komórki (włókna) zdolne do kurczenia się: **szkieletowa** (prążkowana, wielojądrowa, zależna od woli), **serca** (prążkowana, rozgałęziona, niezależna od woli), **gładka** (wrzecionowata, jednojądrowa, niezależna od woli) | ruch całego ciała, pompowanie krwi, przesuwanie pokarmu i regulacja szerokości naczyń | mięśnie szkieletowe (np. biceps, uda), ściana serca, ściany żołądka, jelit i naczyń krwionośnych |
| **Tkanka kostna** | komórki kostne ułożone w koncentrycznych kręgach wokół kanałów z naczyniami; twarda, zmineralizowana (sole wapnia) substancja międzykomórkowa | podpora ciała, ochrona narządów wewnętrznych, magazyn wapnia | kości szkieletu (czaszka, kręgosłup, żebra, kości kończyn) |
| **Tkanka chrzęstna** | komórki chrzęstne ułożone często po 2–3 w jamkach; sprężysta, elastyczna i śliska substancja międzykomórkowa, brak naczyń krwionośnych | amortyzacja wstrząsów, zmniejszanie tarcia w stawach, giętka podpora | powierzchnie stawowe kości, małżowina uszna, czubek nosa, krążki międzykręgowe, tchawica |
| **Tkanka tłuszczowa** | duże, kuliste komórki ściśle ułożone obok siebie, niemal całe wypełnione wielką kroplą tłuszczu (jądro zepchnięte na brzeg) | magazyn zapasowej energii, termoizolacja (ochrona przed zimnem), amortyzacja narządów | warstwa podskórna, otoczka wokół nerek i serca |
| **Krew** | płynna substancja międzykomórkowa (**osocze**) oraz elementy komórkowe: bezjądrowe **krwinki czerwone**, **krwinki białe** z jądrem i fragmenty komórek (**płytki krwi**) | transport tlenu, dwutlenku węgla, pokarmu, hormonów i ciepła; obrona odpornościowa; krzepnięcie | wnętrze serca i wszystkich naczyń krwionośnych |
| **Tkanka nerwowa** | gwiaździste **neurony** (ciało komórki, liczne krótkie dendryty i jeden długi akson) oraz wspierające je komórki glejowe | odbieranie bodźców, szybkie przewodzenie impulsów nerwowych, przetwarzanie informacji i sterowanie ciałem | mózg, rdzeń kręgowy, nerwy w całym ciele |

```callout
kind: wskazowka
title: Jak zapamiętać cztery tkanki łączne?
text: '**Tkanka kostna, chrzęstna, tłuszczowa oraz krew** należą do jednej wielkiej rodziny **tkanek łącznych**. Wspólna cecha większości z nich to wyraźna, często bardzo obfita **substancja międzykomórkowa** – w kości twarda jak kamień, w chrząstce sprężysta jak guma, a we krwi zupełnie płynna (osocze)!'
```

## Mapa 13 narządów i ich układów

```steps
title: Narządy z rozdziału 2 – szybki przegląd według układów
steps:
  - icon: 🧠
    title: Układ nerwowy
    text: '**Mózg** (jama czaszki – analiza bodźców, myślenie, sterowanie) oraz **rdzeń kręgowy** (wewnątrz kręgosłupa – przewodzenie impulsów i szybkie odruchy).'
  - icon: ❤️
    title: Układ krwionośny
    text: '**Serce** (klatka piersiowa, za mostkiem lekko w lewo – pompa krwi) oraz **naczynia krwionośne** (całe ciało – sieć transportu krwi).'
  - icon: 🫁
    title: Układ oddechowy
    text: '**Płuca** (klatka piersiowa po obu stronach serca – wymiana gazowa: pobór tlenu i usuwanie dwutlenku węgla).'
  - icon: 🍽️
    title: Układ pokarmowy (i hormonalny)
    text: '**Żołądek** (góra brzucha po lewej – mieszanie i wstępne trawienie białek), **wątroba** (góra brzucha po prawej – oczyszczanie krwi, żółć, zapasy) oraz **trzustka** (głęboko za żołądkiem – enzymy trawienne oraz hormony regulujące cukier).'
  - icon: 🫘
    title: Układ wydalniczy
    text: '**Nerki** (wysoko z tyłu przy kręgosłupie pod żebrami – filtracja krwi i tworzenie moczu) oraz **pęcherz moczowy** (nisko z przodu w miednicy – gromadzenie moczu).'
  - icon: 🌱
    title: Układ rozrodczy
    text: '**Jądra** (w mosznie – plemniki i testosteron), **jajniki** (w miednicy – komórki jajowe i hormony żeńskie) oraz **macica** (środek miednicy – rozwój zarodka i płodu).'
done: Przechodzę do ćwiczeń
```

## Fiszki – sprawdź pamięć

```flashcards
title: Kluczowe pojęcia rozdziału 2
cards:
  - { front: 'tkanka', back: 'Zespół komórek o podobnej budowie i pochodzeniu, które wspólnie wykonują to samo zadanie w organizmie.' }
  - { front: 'tkanka nabłonkowa', back: 'Ściśle ułożone komórki bez substancji międzykomórkowej – okrywają ciało, wyścielają narządy, wchłaniają i wydzielają.' }
  - { front: 'mięsień gładki vs szkieletowy', back: 'Szkieletowy jest prążkowany, działa szybko i podlega woli; gładki nie ma prążków, kurczy się wolniej i działa niezależnie od woli.' }
  - { front: 'krew (jako tkanka)', back: 'Płynna tkanka łączna: osocze + krwinki czerwone (tlen), krwinki białe (obrona) i płytki krwi (krzepnięcie).' }
  - { front: 'neuron', back: 'Komórka nerwowa o ciele z jądrem, krótkich dendrytach (odbierają sygnały) i długim aksonie (przekazuje impuls dalej).' }
  - { front: 'narząd', back: 'Część ciała o określonym kształcie i położeniu, zbudowana z kilku współpracujących tkanek (np. żołądek, serce, nerka).' }
  - { front: 'wątroba', back: 'Duży narząd po prawej stronie pod żebrami: odtruwa krew, wytwarza żółć i magazynuje zapasy cukru oraz witamin.' }
  - { front: 'trzustka', back: 'Gruczoł ukryty za żołądkiem: wytwarza enzymy trawienne oraz insulinę i glukagon regulujące glukozę we krwi.' }
  - { front: 'nerki', back: 'Dwa narządy leżące wysoko z tyłu pod dolnymi żebrami: filtrują krew ze szkodliwych odpadów i tworzą mocz.' }
  - { front: 'komórki macierzyste', back: 'Niewyspecjalizowane komórki zdolne do podziałów i przekształcania się w inne typy komórek – odpowiadają za wzrost i regenerację.' }
  - { front: 'komórka somatyczna vs gameta', back: 'Somatyczna buduje ciało i ma u człowieka 46 chromosomów; gameta (komórka jajowa lub plemnik) ma 23 chromosomy.' }
  - { front: 'funkcjonalna całość', back: 'Ścisła współpraca wszystkich układów narządów – wzajemnie się wspierają, a awaria jednego zaburza pracę pozostałych.' }
```

## Trening porządkowania i dopasowywania

```order
task: Ułóż poziomy organizacji organizmu człowieka od najprostszego do najbardziej złożonego.
items:
  - 'komórka'
  - 'tkanka'
  - 'narząd'
  - 'układ narządów'
  - 'organizm'
```

```match
title: Połącz tkankę z jej charakterystyczną cechą pod mikroskopem
pairs:
  - { left: 'tkanka nabłonkowa', right: 'komórki ściśle przylegają do siebie jak kafelki, brak przestrzeni między nimi' }
  - { left: 'tkanka kostna', right: 'komórki ułożone koncentrycznie w twardej, zmineralizowanej substancji' }
  - { left: 'tkanka chrzęstna', right: 'komórki po 2–3 w jamkach zanurzonych w gładkiej, sprężystej substancji' }
  - { left: 'tkanka tłuszczowa', right: 'kuliste komórki wypełnione jedną wielką kroplą tłuszczu, jądro na brzegu' }
  - { left: 'krew', right: 'płynne osocze z licznymi bezjądrowymi krwinkami czerwonymi' }
  - { left: 'tkanka nerwowa', right: 'komórki z licznymi krótkimi wypustkami i jedną bardzo długą wypustką' }
```

```match
title: Połącz narząd z jego głównym zadaniem
pairs:
  - { left: 'mózg', right: 'analizuje bodźce, kieruje myśleniem, pamięcią i świadomymi ruchami' }
  - { left: 'płuca', right: 'umożliwiają wymianę gazową między powietrzem a krwią' }
  - { left: 'serce', right: 'rytmicznie pompuje krew przez sieć naczyń krwionośnych' }
  - { left: 'wątroba', right: 'oczyszcza krew z toksyn, wytwarza żółć i magazynuje glikogen' }
  - { left: 'nerki', right: 'filtrują krew ze zbędnych produktów przemiany materii i tworzą mocz' }
  - { left: 'jajniki', right: 'miejsce dojrzewania komórek jajowych i wytwarzania hormonów żeńskich' }
```

## Cztery zadania przekrojowe przed sprawdzianem

```reveal
title: Zadanie 1 – rozpoznaj trzy tkanki po opisie preparatu
prompt: |
  Pod mikroskopem oglądasz trzy niepodpisane preparaty:
  - **Preparat A:** Długie, cylindryczne włókna z wyraźnymi poprzecznymi prążkami i wieloma jądrami ułożonymi przy brzegu.
  - **Preparat B:** Wrzecionowate komórki bez prążków, każda z jednym centralnie położonym jądrem.
  - **Preparat C:** Rozgałęzione, poprzecznie prążkowane komórki z jednym (lub dwoma) jądrami pośrodku, połączone ze sobą wstawkami.

  Nazwij każdą tkankę, wskaż, gdzie występuje, i określ, czy podlega naszej woli.
hint: 'Wszystkie trzy preparaty przedstawiają odmiany tkanki mięśniowej!'
answer: |
  - **Preparat A:** tkanka mięśniowa **poprzecznie prążkowana szkieletowa** – buduje mięśnie szkieletowe (np. nóg, rąk); **podlega** naszej woli.
  - **Preparat B:** tkanka mięśniowa **gładka** – buduje ściany narządów wewnętrznych (np. żołądka, jelit, naczyń krwionośnych); **nie podlega** naszej woli.
  - **Preparat C:** tkanka mięśniowa **poprzecznie prążkowana serca** – buduje wyłącznie ścianę serca; **nie podlega** naszej woli i nie męczy się jak mięśnie szkieletowe.
```

```reveal
title: Zadanie 2 – co buduje całą rękę?
prompt: 'Zastanów się, jak wiele tkanek współpracuje w Twoim ramieniu, gdy podnosisz plecak. Wymień co najmniej **pięć różnych tkanek** obecnych w kończynie górnej i krótko opisz zadanie każdej z nich.'
hint: 'Idź warstwami od zewnątrz do środka: skóra, pod skórą, mięśnie, naczynia, nerwy, kości i stawy!'
answer: |
  1. **Tkanka nabłonkowa** (naskórek) – chroni rękę przed otarciami i drobnoustrojami.
  2. **Tkanka tłuszczowa** (pod skórą) – chroni przed utratą ciepła i amortyzuje uderzenia.
  3. **Tkanka mięśniowa szkieletowa** – kurczy się i unosi kości wraz z plecakiem.
  4. **Tkanka kostna** – tworzy twarde dźwignie i rusztowanie ręki.
  5. **Tkanka chrzęstna** – pokrywa końce kości w stawach (łokciowym, barkowym), zmniejszając tarcie.
  6. **Krew** (w naczyniach) – dowozi tlen i glukozę pracującym mięśniom.
  7. **Tkanka nerwowa** – przesyła z mózgu polecenie skurczu mięśni i odbiera wrażenia dotyku.
```

```reveal
title: Zadanie 3 – popraw błędne podpisy na mapie ciała
prompt: |
  W zeszycie kolegi znalazły się trzy błędne zdania. Popraw każde z nich:
  1. „Wątroba leży po lewej stronie pod żebrami, a żołądek po prawej.”
  2. „Nerki leżą nisko na samym dole brzucha, tuż za kością łonową.”
  3. „Trzustka to narząd układu oddechowego leżący w klatce piersiowej.”
hint: 'Sprawdź położenie i funkcję każdego z czterech wymienionych narządów na tabeli z początku lekcji.'
answer: |
  1. **Poprawnie:** Wątroba leży po **prawej** stronie pod żebrami, a żołądek po **lewej**.
  2. **Poprawnie:** Nerki leżą **wysoko z tyłu jamy brzusznej**, po obu stronach kręgosłupa pod dolnymi żebrami (nisko z przodu, za kością łonową, leży **pęcherz moczowy**).
  3. **Poprawnie:** Trzustka należy do **układu pokarmowego i hormonalnego** i leży w górnej części jamy brzusznej, głęboko **za żołądkiem**.
```

```reveal
title: Zadanie 4 – wejście na czwarte piętro jako współpraca układów
prompt: 'Wyjaśnij w 4–5 zdaniach, które układy narządów (i jakie konkretne narządy) współpracują ze sobą podczas szybkiego wbiegnięcia po schodach na czwarte piętro. Dlaczego jedna grupa narządów nie poradziłaby sobie sama?'
hint: 'Połącz pracę nóg (układ ruchu) z tlenem, transportem, sterowaniem oraz odprowadzaniem nadmiaru ciepła.'
answer: 'Podczas wbiegnięcia po schodach **układ nerwowy** (mózg i rdzeń kręgowy) kieruje ruchami mięśni oraz przyspiesza oddech i pracę serca. Mięśnie i kości (**układ ruchu**) unoszą ciało w górę, zużywając dużo energii z glukozy (wcześniej dostarczonej przez **układ pokarmowy**) i tlenu. Dlatego **płuca** (**układ oddechowy**) pobierają więcej tlenu i usuwają dwutlenek węgla, a **serce** i **naczynia krwionośne** (**układ krwionośny**) przyspieszają transport między płucami a mięśniami. Nadmiar wytworzonego ciepła odprowadza **skóra** przez rozszerzenie naczyń i pocenie się. Żaden z tych układów nie wykonałby zadania bez wsparcia pozostałych – organizm działa jako funkcjonalna całość.'
```

## Sprawdź się

```quiz
title: Quiz powtórkowy – 6 pytań z rozdziału 2
questions:
  - question: '1. Która tkanka ma bardzo mało substancji międzykomórkowej, a jej komórki przylegają ściśle do siebie, tworząc barierę ochronną?'
    options:
      - { text: 'tkanka nabłonkowa', correct: true }
      - { text: 'krew', feedback: 'Krew ma bardzo dużo płynnej substancji międzykomórkowej (osocza), w której pływają krwinki.' }
      - { text: 'tkanka kostna', feedback: 'W tkance kostnej między komórkami leży twarda, bogata w wapń substancja międzykomórkowa.' }
      - { text: 'tkanka chrzęstna', feedback: 'Komórki chrzęstne leżą w jamkach otoczonych obfitą, sprężystą substancją międzykomórkową.' }
  - question: '2. Dlaczego dojrzałe krwinki czerwone człowieka nie mają jądra komórkowego i są dwuwklęsłe?'
    options:
      - text: 'Dzięki temu mieszczą więcej hemoglobiny i łatwiej oraz szybciej pobierają i oddają tlen.'
        correct: true
      - text: 'Dzięki temu potrafią szybciej się dzielić we krwi.'
        feedback: 'Bez jądra komórka nie może się dzielić – nowe krwinki powstają z komórek macierzystych w szpiku kostnym.'
      - text: 'Dzięki temu lepiej magazynują tłuszcz zapasowy.'
        feedback: 'Magazynowaniem tłuszczu zajmuje się tkanka tłuszczowa, nie krwinki.'
  - question: '3. Które dwa narządy leżą w klatce piersiowej i bezpośrednio ze sobą współpracują w dostarczaniu tlenu do organizmu?'
    options:
      - { text: 'płuca i serce', correct: true }
      - { text: 'wątroba i żołądek', feedback: 'Wątroba i żołądek leżą w jamie brzusznej i odpowiadają za trawienie.' }
      - { text: 'nerki i pęcherz moczowy', feedback: 'To narządy układu wydalniczego w jamie brzusznej i miednicy.' }
  - question: '4. Który zestaw zawiera WYŁĄCZNIE narządy (bez tkanek i bez układów narządów)?'
    options:
      - { text: 'żołądek, wątroba, trzustka, nerka', correct: true }
      - { text: 'serce, krew, płuca, mózg', feedback: 'Uwaga: krew jest tkanką, a nie narządem!' }
      - { text: 'mózg, rdzeń kręgowy, układ krwionośny, macica', feedback: 'Układ krwionośny to już poziom wyżej – układ narządów.' }
      - { text: 'neuron, kość, żołądek, jajnik', feedback: 'Neuron to pojedyncza komórka nerwowa.' }
  - question: '5. Które zdanie o tkance chrzęstnej i kostnej jest prawdziwe?'
    options:
      - text: 'Tkanka kostna jest twarda i silnie zmineralizowana, a chrzęstna sprężysta i gładka – pokrywa m.in. powierzchnie stawowe.'
        correct: true
      - text: 'Tkanka chrzęstna jest twardsza od kości, bo zawiera więcej soli wapnia.'
        feedback: 'Jest odwrotnie – to tkanka kostna zawdzięcza twardość solom mineralnym (głównie wapnia).'
      - text: 'Ani kość, ani chrząstka nie należą do tkanek łącznych.'
        feedback: 'Obie są oporowymi tkankami łącznymi.'
  - question: '6. Zaznacz wszystkie zdania, które poprawnie dowodzą, że organizm człowieka jest funkcjonalną całością.'
    multiple: true
    options:
      - text: 'Glukoza wchłonięta w układzie pokarmowym trafia przez układ krwionośny do mięśni, gdzie z udziałem tlenu z płuc uwalnia energię.'
        correct: true
      - text: 'Uszkodzenie nerek prowadzi do zatrucia krwi zbędnymi produktami przemiany materii, co szkodzi m.in. sercu i mózgowi.'
        correct: true
      - text: 'Układ nerwowy i hormonalny wspólnie dopasowują tempo pracy serca i oddechu do aktualnego wysiłku.'
        correct: true
      - text: 'Każdy układ narządów działa zupełnie niezależnie od zmian zachodzących w pozostałych układach.'
        feedback: 'Układy są ze sobą ściśle powiązane – zmiana w jednym natychmiast wpływa na inne.'
```

## Przed sprawdzianem

```callout
kind: wskazowka
title: Lista kontrolna przed sprawdzianem z działu 2
text: |
  Sprawdź, czy bez zaglądania do notatek potrafisz:

  1. rozpoznać po opisie i rysunku wszystkie **7 tkanek człowieka** (nabłonkową, mięśniową, kostną, chrzęstną, tłuszczową, krew i nerwową),
  2. wyjaśnić związek między budową każdej z tych tkanek a jej funkcją i podać przykład występowania,
  3. wskazać na ciele położenie i podać zadanie wszystkich **13 narządów** z mapy ciała (mózg, rdzeń kręgowy, serce, naczynia krwionośne, płuca, żołądek, wątroba, trzustka, nerki, pęcherz moczowy, jądra, jajniki, macica),
  4. ułożyć w kolejności poziomy budowy organizmu (komórka → tkanka → narząd → układ narządów → organizm),
  5. udowodnić na przykładzie codziennej czynności lub choroby, że organizm tworzy **funkcjonalną całość**.
```

## Podsumowanie

- Siedem podstawowych tkanek człowieka – **nabłonkowa, mięśniowa, kostna, chrzęstna, tłuszczowa, krew i nerwowa** – różni się kształtem komórek i rodzajem substancji międzykomórkowej w ścisłym związku z pełnioną funkcją.
- Każdy **narząd** (np. żołądek, serce, płuca, wątroba, nerka) buduje kilka współpracujących tkanek.
- Znajomość dokładnego położenia 13 kluczowych narządów (z pamięcią o prawym położeniu wątroby, wysokim tylnym położeniu nerek i ukrytej za żołądkiem trzustce) pozwala zrozumieć pracę wszystkich układów.
- Organizm człowieka jest uporządkowaną hierarchią (**komórka → tkanka → narząd → układ narządów → organizm**) działającą jak jedna **funkcjonalna całość**.
