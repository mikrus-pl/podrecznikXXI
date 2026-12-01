---
title: "Krew – tkanka, która płynie"
requirements: ["II.6.1", "III.4.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego krew zaliczamy do tkanek łącznych oraz z czego składa się osocze,'
  - 'rozpoznasz i porównasz trzy rodzaje elementów morfotycznych krwi: erytrocyty, leukocyty i trombocyty,'
  - 'wykażesz związek między budową krwinek czerwonych, białych i płytek krwi a ich zadaniami,'
  - 'opiszesz rolę osocza oraz mechanizm powstawania skrzepu po skaleczeniu.'
keywords: [krew, tkanka łączna, osocze, erytrocyty, hemoglobina, leukocyty, przeciwciała, trombocyty, płytki krwi, skrzep]
---

## Sok malinowy? Nie – żywa autostrada!

Gdy skaleczysz palec, na skórze pojawia się kropla czerwonego płynu. Gołym okiem wygląda jak jednolity, gęsty sok. Ale wystarczy odwirować probówkę krwi w laboratoryjnej wirówce, żeby zobaczyć prawdę: krew natychmiast rozdziela się na dwie wyraźne warstwy!

Ponad połowę objętości (około 55%) zajmuje przezroczysty, słomkowożółty płyn – **osocze**. Na dnie zbiera się ciemniejsza, czerwona warstwa miliardów komórek i ich fragmentów – **składników (elementów) morfotycznych krwi** (około 45% objętości).

## Dlaczego krew jest tkanką łączną?

Może się wydawać dziwne, że płynną krew umieszczamy w tej samej grupie tkanek co twardą kość i sprężystą chrząstkę. Ale przypomnij sobie definicję **tkanki łącznej** z poprzedniej lekcji: to tkanka, w której **komórki są zanurzone w dużej ilości substancji międzykomórkowej**.

We krwi zasada jest dokładnie taka sama – tyle że jej substancja międzykomórkowa jest **płynna** i nazywa się **osoczem**! Co więcej, krew dosłownie „łączy” wszystkie części ciała: odbiera tlen z płuc i pokarm z jelit, rozwozi je do każdej komórki, a z powrotem zabiera zbędne odpady.

```callout
kind: definicja
title: Skład krwi
text: '**Krew** to płynna tkanka łączna złożona z płynnej substancji międzykomórkowej – **osocza** (ok. 55%) – oraz zawieszonych w nim **elementów morfotycznych** (ok. 45%): krwinek czerwonych, krwinek białych i płytek krwi. Elementy morfotyczne powstają w **czerwonym szpiku kostnym** wewnątrz kości.'
```

## Osocze – płynny transporter

Około **90% osocza stanowi woda**, a pozostałe 10% to rozpuszczone w niej cenne substancje:
- **składniki odżywcze** wchłonięte z jelit (np. glukoza – podstawowe paliwo komórek),
- **białka osocza** (część z nich bierze udział w krzepnięciu krwi, a inne – przeciwciała – w obronie przed chorobami),
- **sole mineralne** i **hormony** (chemiczne sygnały sterujące pracą narządów),
- **zbędne produkty przemiany materii**, w tym większość **dwutlenku węgla ($\text{CO}_2$)** transportowanego z tkanek do płuc!

Oprócz transportu osocze pomaga też rozprowadzać ciepło z pracujących mięśni i wątroby po całym ciele, utrzymując stałą temperaturę organizmu.

## Trzech bohaterów pod mikroskopem

Każdy z trzech rodzajów elementów morfotycznych ma zupełnie inny kształt – idealnie dopasowany do swojego zadania.

```scene
model: biologia/mikroskop-tkanek
title: Rozmaz krwi pod mikroskopem
caption: 'Kropla krwi rozsmarowana cienko na szkiełku i wybarwiona. Dla czytelności krwinek białych jest tu więcej niż w prawdziwym rozmazie – naprawdę jedna przypada na kilkaset czerwonych.'
height: 470
params: { preparat: krew, obiektyw: 10, barwnik: he }
controls:
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 10
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - id: barwnik
    label: Barwnik
    type: choice
    value: he
    options: [{ value: he, label: róż i fiolet }, { value: niebieski, label: błękit }, { value: brak, label: bez barwnika }]
  - { id: podpisy, label: Podpisy, type: toggle, value: true }
steps:
  - title: Tysiące krążków
    text: 'Rozmaz przy powiększeniu 100×. Całe pole pokrywają drobne, luźno leżące krążki. Gdzieniegdzie leży większa komórka z ciemnym jądrem.'
    state: { obiektyw: 10, barwnik: he }
  - title: Krwinka czerwona
    text: 'Przy 400×: **erytrocyt** to krążek **bez jądra**. Jaśniejszy środek pokazuje, że krążek jest wklęsły z obu stron – w środku najcieńszy.'
    state: { obiektyw: 40 }
    focus: erytrocyt
  - title: Krwinka biała
    text: '**Leukocyt** jest większy i **ma jądro**. To jądro jest podzielone na kilka płatów połączonych cienkimi nitkami.'
    state: { obiektyw: 40 }
    focus: leukocyt
  - title: Inna krwinka biała
    text: 'To też leukocyt, ale innego rodzaju – **limfocyt**. Jego duże, okrągłe jądro wypełnia prawie całą komórkę.'
    state: { obiektyw: 40 }
    focus: limfocyt
  - title: Płytki krwi
    text: '**Płytki krwi** to najmniejsze, fioletowe okruchy – fragmenty komórek bez jądra. Uruchamiają krzepnięcie krwi.'
    state: { obiektyw: 40 }
    focus: plytki
  - title: A gdzie osocze?
    text: '**Osocze** to płyn, w którym pływają krwinki. Na rozmazie wyschło, więc widać tylko jasne tło między nimi.'
    state: { obiektyw: 40 }
    focus: osocze
  - title: Bez barwnika
    text: 'Bez barwnika krwinki czerwone są ledwo żółtawe, a jąder krwinek białych prawie nie widać. Dlatego rozmaz krwi zawsze się barwi.'
    state: { obiektyw: 40, barwnik: brak }
parts:
  - id: erytrocyt
    name: Krwinka czerwona (erytrocyt)
    text: Dwuwklęsły krążek bez jądra. Jaśniejszy środek to miejsce, gdzie krążek jest najcieńszy. Ma ok. 7,5 µm – porównaj z podziałką.
  - id: leukocyt
    name: Krwinka biała (leukocyt)
    text: Większa od erytrocytu, z jądrem podzielonym na płaty. Potrafi pełzać i niszczyć bakterie.
  - id: limfocyt
    name: Limfocyt
    text: Inny rodzaj krwinki białej. Duże, okrągłe jądro wypełnia prawie całą komórkę. Limfocyty wytwarzają przeciwciała.
  - id: plytki
    name: Płytki krwi
    text: Drobne fragmenty komórek bez jądra. Przyklejają się do uszkodzonego naczynia i uruchamiają krzepnięcie.
  - id: osocze
    name: Osocze
    text: Płynna substancja międzykomórkowa krwi. Na wyschniętym rozmazie widać tylko jasne tło między krwinkami.
```

Pod mikroskopem krwinki wyglądają jak płaskie plamki. A jaki kształt mają naprawdę?

```scene
model: biologia/krwinki-z-czastek
title: Krwinki w trzech wymiarach
caption: 'Rysunek z cząstek światła – do oglądania; możesz go złapać i obrócić. Barwy są umowne: ciepły odcień to krwinki czerwone, żółtozielony – jądro komórkowe.'
height: 440
steps:
  - title: Krwinka czerwona
    text: 'To **krążek wklęsły z obu stron** – z wgłębieniem u góry i takim samym od spodu, ale bez dziurki na wylot. Obróć rysunek i obejrzyj go z drugiej strony.'
    state: { ksztalt: krwinka-czerwona }
  - title: Ta sama krwinka w przekroju
    text: 'Przecinamy krążek na pół. Teraz widać to wyraźnie: przy brzegu jest **gruby**, a w środku około trzy razy **cieńszy**. W środku nie ma jądra – całe wnętrze wypełnia hemoglobina.'
    state: { ksztalt: krwinka-przekroj }
  - title: Krwinka biała
    text: 'Jest prawie kulista i ma **jądro** – tutaj podzielone na trzy płaty połączone cienkimi mostkami. Przez przezroczystą błonę widać je w środku komórki.'
    state: { ksztalt: krwinka-biala }
  - title: Wszystkie trzy obok siebie
    text: 'Tu rozmiary są prawdziwe: krwinka biała jest największa, czerwone są od niej mniejsze, a drobne okruchy to **płytki krwi**. Liczby już nie: w kropli krwi na jedną krwinkę białą przypada kilkaset czerwonych.'
    state: { ksztalt: krew-w-skali }
```

### 1. Krwinki czerwone (erytrocyty) – kurierzy tlenu

W jednej maleńkiej kropli krwi o objętości $1\ \text{mm}^3$ (wielkości łebka szpilki) pływa aż **4,5–5,5 miliona erytrocytów**! To one nadają krwi czerwony kolor.

- **Kształt:** **dwuwklęsłe krążki** (jak mały spłaszczony pączek z wgłębieniami z obu stron, ale bez dziurki na wylot).
- **Niezwykła cecha u ssaków (i człowieka):** dojrzałe krwinki czerwone **nie mają jądra komórkowego**!
- **Dlaczego taka budowa jest genialna?**
  - Brak jądra zwalnia mnóstwo miejsca w środku na **hemoglobinę** – czerwone białko z atomami żelaza, które w płucach łatwo przyłącza tlen ($\text{O}_2$), a w pracujących tkankach oddaje go komórkom.
  - Dwuwklęsły kształt zwiększa powierzchnię, przez którą tlen wnika i wychodzi, a ogromna elastyczność pozwala krwince zgiąć się niemal na pół i przecisnąć przez najcieńsze naczynia włosowate!
- **Cena specjalizacji:** Bez jądra erytrocyt nie może się dzielić ani naprawiać, dlatego żyje krótko (około 120 dni), a szpik kostny produkuje w każdej sekundzie miliony nowych.

### 2. Krwinki białe (leukocyty) – strażnicy odporności

Jest ich znacznie mniej niż czerwonych (około 4–10 tysięcy w $1\ \text{mm}^3$ krwi), ale są od nich większe i **mają wyraźne jądro komórkowe** – często o fantazyjnych, płatowatych lub podkowiastych kształtach.

- **Co potrafią?** Potrafią aktywnie zmieniać kształt, **pełzać** (trochę jak ameba!) i przeciskać się między komórkami ściany naczynia krwionośnego prosto w głąb zakażonej tkanki!
- **Zadanie:** **obrona organizmu przed drobnoustrojami** (bakteriami, wirusami) i obcymi substancjami. Część leukocytów dosłownie pochłania i trawi bakterie, a inne wytwarzają **przeciwciała**, które oznaczają i unieszkodliwiają intruzów. Podczas infekcji liczba leukocytów we krwi gwałtownie rośnie!

### 3. Płytki krwi (trombocyty) – ekipa ratunkowa

To najmniejsze elementy krwi (150–400 tysięcy w $1\ \text{mm}^3$). Nie są nawet całymi komórkami – to drobne **fragmenty komórek** otoczone błoną, pozbawione jądra. Ich zadaniem jest **krzepnięcie krwi**, które ratuje nas przed wykrwawieniem.

```steps
title: Jak powstaje skrzep na skaleczonym palcu?
steps:
  - icon: 🩹
    title: Przerwanie naczynia
    text: 'Skaleczenie przerywa ścianę drobnego naczynia krwionośnego – krew zaczyna wypływać.'
  - icon: 🧩
    title: Płytki krwi w akcji
    text: '**Trombocyty** (płytki krwi) natychmiast przyklejają się do uszkodzonych brzegów naczynia, zlepiają się i pękają, uwalniając substancje uruchamiające krzepnięcie.'
  - icon: 🕸️
    title: Białkowa sieć
    text: 'Z rozpuszczonego w osoczu białka powstaje gęsta sieć nierozpuszczalnych nitek białkowych (włóknika), przypominająca mikroskopijną pajęczynę.'
  - icon: 🛑
    title: Naturalny korek – skrzep
    text: 'W tę sieć łapią się erytrocyty i inne komórki krwi. Powstaje **skrzep**, który zatyka ranę, zatrzymuje krwawienie i blokuje drogę bakteriom!'
done: Rana zabezpieczona!
```

```callout
kind: ciekawostka
title: Żelazo w Twoim talerzu
text: 'Każda cząsteczka hemoglobiny potrzebuje **żelaza**, żeby móc wiązać tlen. Gdy w diecie brakuje żelaza (lub gdy jest za mało erytrocytów), rozwija się niedokrwistość (anemia) – komórki dostają mniej tlenu, więc pojawia się szybkie zmęczenie, bladość i zawroty głowy.'
```

## Krew w pigułce

| składnik krwi | jądro komórkowe | kształt i wygląd | główne zadanie |
|---|---|---|---|
| **osocze** (ok. 55%) | nie dotyczy (płyn) | słomkowożółta ciecz (90% wody + białka, glukoza, sole, hormony) | transport substancji pokarmowych, hormonów, $\text{CO}_2$ i ciepła; udział w krzepnięciu |
| **krwinki czerwone (erytrocyty)** | **brak** (u ssaków) | małe, czerwone, **dwuwklęsłe krążki** | transport tlenu ($\text{O}_2$) za pomocą **hemoglobiny** |
| **krwinki białe (leukocyty)** | **obecne** (różne kształty) | większe, bezbarwne (w preparatach barwione na fioletowo), zdolne do pełzania | obrona organizmu: pochłanianie bakterii i wytwarzanie przeciwciał |
| **płytki krwi (trombocyty)** | **brak** (fragmenty komórek) | bardzo drobne, nieregularne płytki | uruchamianie **krzepnięcia krwi** i tworzenie skrzepu |

```callout
kind: zapamietaj
title: Pięć litrów na okrągło
text: 'W ciele dorosłego człowieka krąży średnio około **5 litrów krwi** (u nastolatków około 3–4 litry). Wszystkie trzy rodzaje elementów morfotycznych powstają nieustannie w **czerwonym szpiku kostnym** – dlatego po oddaniu krwi przez krwiodawców albo po drobnym krwawieniu organizm szybko uzupełnia jej skład.'
```

## Utrwal nazwy i przeanalizuj wyniki badań

```match
title: Połącz składnik krwi z jego charakterystyczną cechą
pairs:
  - { left: 'osocze', right: 'płynna substancja międzykomórkowa (ok. 55% krwi), transportuje glukozę, hormony i CO₂' }
  - { left: 'erytrocyty', right: 'dwuwklęsłe krążki bez jądra wypełnione hemoglobiną' }
  - { left: 'leukocyty', right: 'komórki z jądrem zdolne do pełzania i niszczenia drobnoustrojów' }
  - { left: 'trombocyty', right: 'fragmenty komórek bez jądra tworzące skrzep w miejscu rany' }
```

```flashcards
title: Nazwy polskie i naukowe składników krwi
cards:
  - { front: 'erytrocyty', back: 'Krwinki czerwone – dwuwklęsłe krążki bez jądra, przenoszą tlen dzięki hemoglobinie.' }
  - { front: 'leukocyty', back: 'Krwinki białe – komórki z jądrem, potrafią pełzać i chronią organizm przed drobnoustrojami.' }
  - { front: 'trombocyty', back: 'Płytki krwi – drobne fragmenty komórek bez jądra, odpowiadają za krzepnięcie krwi.' }
  - { front: 'osocze', back: 'Płynna substancja międzykomórkowa krwi (ok. 55% objętości), transportuje m.in. glukozę, hormony i CO₂.' }
  - { front: 'hemoglobina', back: 'Czerwony barwnik białkowy zawierający żelazo; wiąże tlen w erytrocytach.' }
```

```reveal
title: Zadanie 1 – przeczytaj wynik morfologii w laboratorium diagnostycznym
prompt: 'W badaniu krwi (morfologii) u pacjenta stwierdzono **bardzo podwyższoną liczbę leukocytów** przy prawidłowej liczbie erytrocytów i trombocytów. O czym najczęściej świadczy taki wynik?'
hint: 'Przypomnij sobie, jakie zadanie w organizmie pełnią krwinki białe.'
answer: 'Podwyższony poziom **leukocytów** (krwinek białych) oznacza zwykle, że organizm walczy z **zakażeniem (infekcją)**, np. bakteryjną, lub toczy się stan zapalny – szpik kostny wysłał do krwi dodatkowe „oddziały obronne”.'
```

```reveal
title: Zadanie 2 – zysk i koszt braku jądra
prompt: 'Brak jądra komórkowego sprawia, że krwinka czerwona nie może się dzielić i żyje tylko około 4 miesięcy. Dlaczego mimo tej wady brak jądra jest dla ssaków ogromną korzyścią?'
hint: 'Pomyśl o tym, jaką pracę wykonuje erytrocyt i ile miejsca zajęłoby w nim jądro.'
answer: 'Dzięki usunięciu jądra niemal całe wnętrze erytrocytu można wypełnić **hemoglobiną** – komórka przenosi znacznie więcej tlenu. Dodatkowo bez sztywnego jądra krwinka jest cieńsza (dwuwklęsła) i bardziej elastyczna, więc łatwiej przeciska się przez najcieńsze naczynia włosowate. A krótkie życie nie jest problemem, bo czerwony szpik kostny nieustannie wytwarza nowe krwinki.'
```

## Sprawdź się

```quiz
title: Pięć pytań o krew
questions:
  - question: '1. Dlaczego biolodzy zaliczają krew do tkanek łącznych?'
    options:
      - text: 'Bo składa się z elementów komórkowych zawieszonych w dużej ilości substancji międzykomórkowej (osocza).'
        correct: true
      - text: 'Bo jest zbudowana ze ściśle przylegających komórek bez substancji międzykomórkowej.'
        feedback: 'To cecha tkanki nabłonkowej.'
      - text: 'Bo zawiera twarde sole wapnia jak kość.'
        feedback: 'Substancją międzykomórkową krwi jest płynne osocze, bez twardych złogów soli wapnia.'
  - question: '2. Które dwa przystosowania ułatwiają erytrocytom sprawne przenoszenie tlenu?'
    options:
      - text: 'dwuwklęsły kształt i brak jądra komórkowego (więcej miejsca na hemoglobinę)'
        correct: true
      - text: 'duże płatowate jądro i zdolność do pochłaniania bakterii'
        feedback: 'To cechy krwinek białych – leukocytów.'
      - text: 'obecność długiego aksonu w osłonce mielinowej'
        feedback: 'To budowa komórki nerwowej (neuronu).'
  - question: '3. Który składnik krwi odgrywa główną rolę w zatrzymywaniu krwawienia i tworzeniu skrzepu?'
    options:
      - text: 'płytki krwi (trombocyty) współpracujące z białkami osocza'
        correct: true
      - text: 'wyłącznie krwinki białe'
        feedback: 'Leukocyty odpowiadają przede wszystkim za zwalczanie drobnoustrojów.'
      - text: 'wyłącznie woda z osocza'
  - question: '4. Jak transportowana jest większość dwutlenku węgla (CO₂) z tkanek z powrotem do płuc?'
    options:
      - text: 'rozpuszczona i przekształcona w osoczu krwi'
        correct: true
      - text: 'wyłącznie wewnątrz płytek krwi'
        feedback: 'Płytki krwi odpowiadają za krzepnięcie, nie za transport gazów.'
      - text: 'w jądrach krwinek białych'
  - question: '5. Zaznacz wszystkie elementy morfotyczne krwi, które u człowieka NIE mają jądra komórkowego.'
    multiple: true
    options:
      - { text: 'dojrzałe krwinki czerwone (erytrocyty)', correct: true }
      - { text: 'płytki krwi (trombocyty)', correct: true }
      - { text: 'krwinki białe (leukocyty)', feedback: 'Leukocyty zawsze mają wyraźne jądro komórkowe!' }
```

## Podsumowanie

- **Krew** jest płynną **tkanką łączną**, ponieważ składa się z komórek zawieszonych w płynnej substancji międzykomórkowej – **osoczu** (ok. 55% objętości krwi).
- **Osocze** (w ok. 90% woda) transportuje składniki pokarmowe (np. glukozę), białka, sole mineralne, hormony, większość $\text{CO}_2$ oraz ciepło.
- **Krwinki czerwone (erytrocyty)** to elastyczne, dwuwklęsłe krążki bez jądra wypełnione **hemoglobiną** – transportują tlen ($\text{O}_2$).
- **Krwinki białe (leukocyty)** mają jądro, potrafią pełzać i chronią organizm przed drobnoustrojami (pochłaniają je lub tworzą przeciwciała).
- **Płytki krwi (trombocyty)** to drobne fragmenty komórek bez jądra, które uruchamiają **krzepnięcie krwi** i powstawanie skrzepu tamującego krwawienie.
