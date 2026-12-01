---
title: "Komórki macierzyste i komórki rozrodcze"
requirements: ["III.11.3", "V.3", "V.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są komórki macierzyste i dlaczego organizm potrzebuje ich do wzrostu oraz regeneracji,'
  - 'wskażesz miejsca występowania komórek macierzystych w ciele człowieka,'
  - 'porównasz komórki somatyczne z komórkami rozrodczymi (gametami) pod względem funkcji i liczby chromosomów,'
  - 'wykażesz związek między budową komórki jajowej i plemnika a ich zadaniami w zapłodnieniu.'
keywords: [komórki macierzyste, regeneracja, szpik kostny, krew pępowinowa, komórki somatyczne, komórki rozrodcze, gamety, chromosomy, komórka jajowa, plemnik, zapłodnienie]
---

## Dwie zagadki z życia komórek

Gdy rozbijasz kolano na boisku, po tygodniu pod strupkiem pojawia się zupełnie nowa, gładka skóra. Co minutę w Twoim ciele umierają też miliony zużytych krwinek czerwonych, a mimo to krwi wcale nie ubywa. Co więcej, ciało każdego człowieka zawiera ponad 200 typów komórek – od twardych komórek kostnych po rozgałęzione neurony – choć wszystko zaczęło się od **jednej jedynej komórki**.

Skąd biorą się stale nowe, wyspecjalizowane komórki? I druga zagadka: skoro każda zwykła komórka człowieka ma w jądrze komplet instrukcji DNA zapisany w 46 chromosomach, to dlaczego podczas połączenia komórki mamy i komórki taty dziecko nie ma 92 chromosomów?

Odpowiedź na oba pytania kryje się w dwóch niezwykłych grupach komórek: **komórkach macierzystych** oraz **komórkach rozrodczych**.

## Komórki macierzyste – żywy warsztat naprawczy

Większość dojrzałych, mocno wyspecjalizowanych komórek ciała nie potrafi już się dzielić. Krwinka czerwona nie ma nawet jądra komórkowego, a większość dojrzałych neuronów służy nam bez podziałów przez dziesiątki lat. Gdyby organizm nie miał specjalnego zapasu „uniwersalnych” komórek, nie moglibyśmy ani rosnąć, ani leczyć zadrapań, ani wymieniać zużytych komórek krwi i jelit.

Taką rezerwą są **komórki macierzyste**. Wyobraź sobie uczennicę lub ucznia w szkole podstawowej: jeszcze nie wybrali zawodu, ale mają przed sobą wiele możliwych ścieżek – mogą zostać lekarzem, architektką, biologiem albo muzykiem. Podobnie działa komórka macierzysta!

Zobacz najpierw, co potrafi taka komórka.

```scene
model: biologia/gamety
title: Komórka macierzysta – jedna zostaje, druga się specjalizuje
caption: 'Schemat bez zachowania skali. Zielone komórki są niewyspecjalizowane (macierzyste); po prawej – przykłady komórek wyspecjalizowanych, w które mogą się zmienić.'
height: 460
start: steps
params: { widok: macierzyste, cel: krwinka, podzialy: 0 }
steps:
  - title: Na początku komórki są podobne
    text: 'We **wczesnym zarodku** wszystkie komórki są do siebie podobne: okrągłe, z dużym jądrem, **niewyspecjalizowane**. To komórki macierzyste.'
    state: { cel: krwinka, podzialy: 0 }
    focus: zarodek
  - title: Wiele możliwych dróg
    text: 'Komórka macierzysta zarodka może stać się krwinką, komórką naskórka, nerwową, mięśniową albo kostną. Takie przekształcanie się w komórkę wyspecjalizowaną to **różnicowanie**.'
    state: { cel: krwinka, podzialy: 0 }
  - title: Podział – jedna zostaje, druga dojrzewa
    text: 'Przy podziale jedna komórka potomna **zostaje komórką macierzystą**, a druga zmienia się – tu w **krwinkę czerwoną**, która na końcu traci jądro. Kliknij „Podziel komórkę” jeszcze raz.'
    state: { cel: krwinka, podzialy: 1 }
  - title: Zapas się nie kończy
    text: 'Po pięciu podziałach jest pięć nowych krwinek, a komórka macierzysta wciąż jest **jedna**. Tak czerwony szpik kostny codziennie uzupełnia krew.'
    state: { cel: krwinka, podzialy: 5 }
  - title: Inna droga – komórka nerwowa
    text: 'Wybierz cel **neuron** i kliknij „Podziel komórkę”. Zobacz, jak okrągła komórka wypuszcza wypustki.'
    state: { cel: neuron, podzialy: 0 }
  - title: Twoja kolej
    text: 'Zbuduj zestaw: po jednej komórce każdego rodzaju. Ile podziałów potrzeba i ile komórek macierzystych zostanie na końcu?'
    state: { cel: naskorek, podzialy: 0 }
parts:
  - id: zarodek
    name: Wczesny zarodek
    text: 'Kilka dni po zapłodnieniu zarodek to kulka podobnych komórek. To najbardziej wszechstronne komórki macierzyste – powstają z nich wszystkie tkanki i narządy dziecka.'
  - id: komorka-macierzysta
    name: Komórka macierzysta
    text: 'Niewyspecjalizowana komórka, która dzieli się wiele razy i może się **różnicować**. U dorosłych komórki macierzyste są m.in. w czerwonym szpiku kostnym, naskórku, nabłonku jelita i wątrobie.'
  - id: krwinka
    name: Krwinka czerwona
    text: 'Przenosi tlen. Dojrzewając, traci jądro – sama już się nie dzieli, więc stale zastępują ją nowe krwinki ze szpiku.'
  - id: naskorek
    name: Komórka naskórka
    text: 'Płaska komórka nabłonka. Nowe komórki powstają w najgłębszej warstwie naskórka i są wypychane ku górze.'
  - id: neuron
    name: Komórka nerwowa
    text: 'Ma wypustki, którymi przewodzi impulsy. Dojrzałe neurony praktycznie się nie dzielą – dlatego uszkodzenia rdzenia kręgowego goją się tak trudno.'
  - id: miesniowa
    name: Komórka mięśniowa
    text: 'Wydłużona komórka, która potrafi się kurczyć (na rysunku: wrzecionowata komórka mięśnia gładkiego).'
  - id: kostna
    name: Komórka kostna
    text: 'Ma liczne cienkie wypustki i leży w twardej substancji kości.'
controls:
  - id: cel
    label: Komórka potomna stanie się
    type: choice
    options: [{ value: krwinka, label: krwinką }, { value: naskorek, label: naskórkiem }, { value: neuron, label: neuronem }, { value: miesniowa, label: mięśniową }, { value: kostna, label: kostną }]
  - { id: podzialy, label: Podziały, type: slider, min: 0, max: 12, step: 1, value: 0 }
```

```callout
kind: definicja
title: Komórki macierzyste
text: '**Komórki macierzyste** to niewyspecjalizowane komórki, które potrafią się wielokrotnie dzielić (odtwarzając samych siebie) oraz przekształcać (**różnicować**) w wyspecjalizowane komórki różnych tkanek.'
```

Kiedy komórka macierzysta się dzieli, często jedna komórka potomna pozostaje komórką macierzystą (żeby zapas nigdy się nie skończył!), a druga zaczyna się zmieniać i dojrzewa na przykład w nową krwinkę lub nową komórkę naskórka. Dzięki temu komórki macierzyste umożliwiają:

- **wzrost i rozwój organizmu** – we wczesnym zarodku znajdują się najbardziej wszechstronne komórki macierzyste, z których powstają wszystkie tkanki i narządy dziecka,
- **regenerację i stałą odnowę tkanek** – przez całe życie zastępują komórki zużyte, stare albo uszkodzone w wyniku urazu.

### Gdzie w ciele człowieka kryją się komórki macierzyste?

```steps
title: Pięć ważnych źródeł komórek macierzystych
steps:
  - icon: 🦴
    title: Czerwony szpik kostny
    text: 'Wypełnia wnętrze wielu kości (m.in. miednicy, mostka i żeber). Jego komórki macierzyste codziennie produkują miliardy nowych krwinek czerwonych, białych i płytek krwi.'
  - icon: 🩹
    title: Najgłębsza warstwa naskórka
    text: 'Komórki macierzyste w skórze stale się dzielą i wypychają nowe warstwy ku górze. Dzięki temu naskórek wymienia się co kilka tygodni, a skaleczenia szybko się goją.'
  - icon: 🍽️
    title: Nabłonek jelita cienkiego
    text: 'Ściana jelita codziennie znosi kontakt z sokami trawiennymi i przesuwającym się pokarmem, dlatego jej komórki macierzyste odnawiają całą wyściółkę co 3–5 dni.'
  - icon: 🧬
    title: Wątroba
    text: 'Wątroba ma wyjątkową zdolność regeneracji – nawet po uszkodzeniu części narządu potrafi odbudować brakujące komórki.'
  - icon: 🍼
    title: Krew pępowinowa
    text: 'Po narodzinach dziecka z odciętej pępowiny można bezboleśnie pobrać krew niezwykle bogatą w młode komórki macierzyste, zdolne tworzyć wszystkie elementy krwi.'
done: Znam miejsca występowania komórek macierzystych
```

```callout
kind: ciekawostka
title: Jak komórki macierzyste ratują życie?
text: 'Gdy szpik kostny chorej osoby przestaje prawidłowo wytwarzać zdrowe krwinki (na przykład w przebiegu białaczki), lekarze mogą wykonać **przeszczep komórek macierzystych** od zgodnego dawcy albo z banku krwi pępowinowej. Podane do krwi komórki macierzyste same odnajdują drogę do wnętrza kości i zaczynają produkować zdrową krew.'
```

## Komórki somatyczne i komórki rozrodcze (gamety)

Spójrzmy teraz na wszystkie komórki ciała człowieka z innej strony – pod kątem ilości **informacji genetycznej** (DNA) zapisanej w ich jądrach komórkowych. Długie nici DNA układają się podczas podziału komórki w wyraźne pałeczki zwane **chromosomami**.

W organizmie człowieka rozróżniamy dwie wielkie grupy komórek:

1. **Komórki somatyczne** (od greckiego słowa *soma* – ciało) to wszystkie komórki budujące nasze tkanki i narządy: komórki skóry, mięśni, kości, wątroby, żołądka czy układu nerwowego. Każda komórka somatyczna człowieka (z wyjątkiem bezjądrowych krwinek czerwonych) zawiera **pełny, podwójny zestaw informacji genetycznej**, czyli **46 chromosomów** (23 pary: jeden zestaw 23 chromosomów pochodzi od mamy, a drugi zestaw 23 chromosomów od taty).
2. **Komórki rozrodcze**, nazywane również **gametami**, nie budują narządów – służą wyłącznie do rozmnażania, czyli przekazania informacji genetycznej kolejnemu pokoleniu. Są to **komórki jajowe** (u kobiet, powstające w jajnikach) oraz **plemniki** (u mężczyzn, powstające w jądrach). Każda gameta zawiera **dokładnie połowę informacji genetycznej**, czyli pojedynczy zestaw **23 chromosomów**.

### Dlaczego gamety muszą mieć połowę chromosomów?

Policzmy! Wyobraź sobie, co by się stało, gdyby podczas zapłodnienia łączyły się komórki mające po 46 chromosomów:
- w pierwszym pokoleniu powstałaby komórka z $46 + 46 = 92$ chromosomami,
- w drugim pokoleniu byłoby ich już $92 + 92 = 184$,
- po kilku pokoleniach jądro komórkowe nie zmieściłoby nadmiaru DNA i organizm w ogóle nie mógłby się rozwijać!

Sprawdź w modelu, co dzieje się z liczbą chromosomów przy zapłodnieniu.

```scene
model: biologia/gamety
title: Ile chromosomów ma zygota?
caption: 'Schemat: chromosomy narysowano jako pałeczki, a jądra – dużo większe niż w rzeczywistości. Różowe chromosomy pochodzą od matki, błękitne – od ojca.'
height: 460
start: steps
params: { widok: chromosomy, polowa: true, polacz: false, pokolenie: 1 }
steps:
  - title: Dwie gamety, po 23 chromosomy
    text: 'W jądrze **komórki jajowej** są **23** chromosomy, w główce **plemnika** – też **23**. To połowa zestawu zwykłej komórki ciała.'
    state: { polowa: true, polacz: false, pokolenie: 1 }
  - title: Zapłodnienie – 23 + 23 = 46
    text: 'Jądra łączą się i powstaje **zygota**. Ma **46** chromosomów: 23 od matki i 23 od ojca, ułożone w **23 pary**.'
    state: { polowa: true, polacz: true, pokolenie: 1 }
    focus: zygota
  - title: A gdyby gamety miały po 46?
    text: 'Teraz gamety mają pełny zestaw: komórka jajowa i plemnik niosą po 46 chromosomów, a zygota – $46 + 46 = 92$. Dwa razy za dużo!'
    state: { polowa: false, polacz: true, pokolenie: 1 }
  - title: Następne pokolenie – 184
    text: 'Dziecko z 92 chromosomami wytwarzałoby gamety z 92 chromosomami, a jego dziecko miałoby $92 + 92 = 184$. W jądrze zaczyna brakować miejsca.'
    state: { polowa: false, polacz: true, pokolenie: 2 }
  - title: Połowa – i zawsze jest 46
    text: 'Gdy gamety mają połowę zestawu, w każdym pokoleniu wychodzi to samo: $23 + 23 = 46$. Przesuń suwak „Pokolenie” i sprawdź.'
    state: { polowa: true, polacz: true, pokolenie: 3 }
parts:
  - id: gameta-zenska
    name: Komórka jajowa
    text: 'W jej jądrze są **23 chromosomy** – połowa zestawu (różowe: od matki).'
  - id: gameta-meska
    name: Plemnik
    text: 'W jądrze w główce też są **23 chromosomy** (błękitne: od ojca) – tyle samo co w komórce jajowej, choć plemnik jest wiele razy mniejszy.'
  - id: zygota
    name: Zygota
    text: 'Pierwsza komórka nowego organizmu. Ma **46 chromosomów** w 23 parach: w każdej parze jeden chromosom od matki i jeden od ojca – tyle, ile każda komórka somatyczna.'
  - id: rachunek
    name: Liczba chromosomów w zygocie
    text: 'Gdy gamety mają połowę zestawu, w każdym pokoleniu wychodzi 46. Gdyby miały pełny zestaw, liczba podwajałaby się: 92, 184, 368…'
controls:
  - { id: polacz, label: Zapłodnienie, type: toggle, value: false }
  - { id: polowa, label: Gamety mają połowę zestawu, type: toggle, value: true }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 1, max: 3, step: 1, value: 1 }
```

Przyroda rozwiązała ten problem genialnie: w trakcie powstawania gamet liczba chromosomów zmniejsza się o połowę (z 46 do 23). Gdy podczas **zapłodnienia** łączą się jądro plemnika i jądro komórki jajowej, powstaje pierwsza komórka nowego organizmu – **zygota**, w której odtwarza się pełny, właściwy dla człowieka zestaw:

$$
23\ (\text{komórka jajowa}) + 23\ (\text{plemnik}) = 46\ (\text{zygota – nowy człowiek})
$$

```callout
kind: zapamietaj
title: Liczba chromosomów u człowieka
text: 'Komórka **somatyczna** (np. komórka skóry, mięśnia, wątroby) ma **46 chromosomów** (23 pary – podwójny zestaw DNA). **Gameta** (komórka jajowa lub plemnik) ma dokładnie połowę – **23 chromosomy**, aby po zapłodnieniu znowu powstał pełny zestaw 46 chromosomów.'
```

## Komórka jajowa i plemnik – dwa różne projekty do dwóch różnych zadań

Choć komórka jajowa i plemnik niosą dokładnie tyle samo chromosomów (po 23), wyglądają jak dwa różne światy. Dlaczego? Ponieważ ich budowa jest idealnie dopasowana do roli w zapłodnieniu!

Zanim przeczytasz opis, porównaj obie komórki w tej samej skali.

```scene
model: biologia/gamety
title: Komórka jajowa i plemnik w prawdziwej skali
caption: 'Obie komórki narysowano w tej samej skali (podziałka: 0,05 mm). Lupa pokazuje plemnik 5 razy większy niż obok komórki jajowej. Kolory są umowne.'
height: 460
start: steps
params: { widok: skala, glowki: 0, objetosc: false }
steps:
  - title: Jedna skala dla obu komórek
    text: 'Tak wyglądają obok siebie **komórka jajowa** i **plemnik** – w tej samej skali. Komórka jajowa to największa komórka ciała człowieka, plemnik – jedna z najmniejszych.'
    state: { glowki: 0, objetosc: false }
  - title: 0,12 mm, z osłonkami ok. 0,15 mm
    text: 'Sama komórka jajowa ma ok. $0{,}12\ \text{mm}$ średnicy, a razem z **osłonkami** – ok. $0{,}15\ \text{mm}$. Stąd zakres 0,12–0,15 mm.'
    state: { glowki: 0, objetosc: false }
  - title: Ile główek w średnicy?
    text: 'Główka plemnika ma ok. $0{,}005\ \text{mm}$. Ułóżmy główki jedna przy drugiej: $24 \cdot 0{,}005\ \text{mm} = 0{,}12\ \text{mm}$ – **24 główki** wypełniają całą średnicę.'
    state: { glowki: 24, objetosc: false }
  - title: A objętość?
    text: 'Kula 24 razy szersza mieści $24 \cdot 24 \cdot 24 = 13\,824$ razy więcej. Dlatego w komórce jajowej zmieściłoby się **kilkanaście tysięcy** główek plemnika.'
    state: { glowki: 24, objetosc: true }
  - title: Główka – jądro i enzymy
    text: 'W lupie: **główka** mieści jądro z 23 chromosomami (fioletowe), a na czubku – pęcherzyk z **enzymami** (zielony), które pomagają rozpuścić osłonki komórki jajowej.'
    state: { glowki: 0, objetosc: false }
    focus: glowka
  - title: Wstawka i witka – napęd
    text: '**Wstawka** jest pełna **mitochondriów** (pomarańczowe paski) – uwalnia się w nich energia do ruchu. Długa **witka** wykonuje faliste ruchy i pcha plemnik do przodu.'
    state: { glowki: 0, objetosc: false }
    focus: wstawka
  - title: Twoja kolej
    text: 'Przesuń suwak „Główki w rzędzie”. Ile milimetrów zajmuje 10 główek? Ile główek mieści się w połowie średnicy?'
    state: { glowki: 0, objetosc: false }
parts:
  - id: komorka-jajowa
    name: Komórka jajowa
    text: 'Największa komórka ciała człowieka: ok. 0,12 mm średnicy. Kulista i nieruchoma. Żółte kropki to **materiały zapasowe**, które odżywią zarodek przez pierwsze dni.'
  - id: oslonki
    name: Osłonki
    text: 'Warstwy chroniące komórkę jajową z zewnątrz. Z nimi średnica wynosi ok. 0,15 mm. Po wniknięciu jednego plemnika osłonka się uszczelnia.'
  - id: jadro-jajowe
    name: Jądro komórki jajowej
    text: 'Zawiera **23 chromosomy** – połowę zestawu.'
  - id: plemnik
    name: Plemnik (w tej samej skali)
    text: 'Cały, razem z witką, ma ok. 0,05–0,06 mm – mniej niż połowę średnicy komórki jajowej. Sama główka ma ok. 0,005 mm.'
  - id: glowka
    name: Główka
    text: 'Zawiera ściśle upakowane jądro z 23 chromosomami, a na czubku pęcherzyk z enzymami, które pomagają rozpuścić osłonki komórki jajowej.'
  - id: wstawka
    name: Wstawka
    text: '„Silnikownia” pełna mitochondriów – w procesie oddychania komórkowego uwalnia się w nich energia potrzebna do ruchu.'
  - id: witka
    name: Witka
    text: 'Długa, giętka wypustka. Jej faliste ruchy napędzają plemnik do przodu.'
  - id: skala
    name: Podziałka
    text: 'Odcinek odpowiada 0,05 mm. Obie komórki narysowano w tej samej skali – tylko lupa powiększa.'
  - id: szereg
    name: Główki wzdłuż średnicy
    text: 'Każda główka ma ok. 0,005 mm, więc 24 główki ułożone jedna przy drugiej dają 0,12 mm – całą średnicę komórki jajowej.'
controls:
  - { id: glowki, label: Główki w rzędzie, type: slider, min: 0, max: 24, step: 1, value: 0 }
  - { id: objetosc, label: Porównaj objętość, type: toggle, value: false }
```

- **Komórka jajowa** to prawdziwy „statek-baza” z prowiantem na start nowego życia. Jest **największą komórką ciała człowieka** (ma średnicę około 0,12–0,15 mm – niemal tyle co kropka postawiona ostrym ołówkiem). Ma kształt kuli i **nie potrafi się samodzielnie poruszać** (w jajowodzie przesuwają ją rzęski i skurcze mięśni gładkich). W jej obfitej cytoplazmie zgromadzone są liczne **materiały zapasowe**, które odżywią dzielący się zarodek przez pierwsze dni po zapłodnieniu. Z zewnątrz chronią ją warstwy osłonek.
- **Plemnik** to lekki, wyścigowy „kurier” stworzony wyłącznie do szybkiego dotarcia do celu. Jest jedną z **najmniejszych komórek człowieka** (jego główka ma zaledwie ok. 0,005 mm, czyli objętościowo mieści się w komórce jajowej kilkanaście tysięcy razy!), niemal bez zapasów pokarmowych, za to niezwykle **ruchliwy**. Składa się z trzech wyspecjalizowanych części:
  1. **Główka** – zawiera ściśle upakowane jądro komórkowe (23 chromosomy) oraz na samym czubku specjalny pęcherzyk z enzymami, które pomagają rozpuścić osłonki komórki jajowej.
  2. **Wstawka** – „silnikownia” pełna gęsto ułożonych **mitochondriów**, w których w procesie oddychania komórkowego uwalnia się energia niezbędna do ruchu.
  3. **Witka (ogonek)** – długa, giętka wypustka wykonująca faliste ruchy, które napędzają plemnik do przodu.

| Cecha | Komórka somatyczna | Komórka jajowa (gameta żeńska) | Plemnik (gameta męska) |
|---|---|---|---|
| **Główna funkcja** | buduje tkanki i narządy organizmu | łączy się z plemnikiem, dostarcza połowę DNA i zapasy dla zarodka | dociera do komórki jajowej i dostarcza połowę DNA |
| **Miejsce powstawania / występowania** | wszystkie tkanki i narządy ciała | jajniki | jądra |
| **Liczba chromosomów (u człowieka)** | 46 (pełny, podwójny zestaw) | 23 (połowa – pojedynczy zestaw) | 23 (połowa – pojedynczy zestaw) |
| **Wielkość** | zróżnicowana (zależna od tkanki) | bardzo duża (ok. 0,12–0,15 mm) | bardzo mały (główka ok. 0,005 mm) |
| **Zdolność samodzielnego ruchu** | brak (wyjątek: część krwinek białych) | brak (przesuwana biernie) | bardzo wysoka dzięki ruchliwej witce |
| **Cechy szczególne budowy** | kształt dopasowany do konkretnej tkanki | kulista, bogata w materiały zapasowe, otoczona osłonkami | główka z jądrem i enzymami, wstawka z mitochondriami, długa witka |

## Przećwicz pojęcia i rozwiąż zagadki

```match
title: Dopasuj rodzaj komórki lub jej element do opisu
pairs:
  - { left: 'komórka macierzysta', right: 'niewyspecjalizowana komórka zdolna do podziałów i przekształcania się w inne komórki' }
  - { left: 'komórka somatyczna', right: 'komórka budująca ciało, posiadająca u człowieka 46 chromosomów' }
  - { left: 'komórka jajowa', right: 'duża, nieruchoma gameta żeńska bogata w materiały zapasowe' }
  - { left: 'główka plemnika', right: 'mieści jądro z 23 chromosomami i enzymy do pokonania osłonek komórki jajowej' }
  - { left: 'wstawka plemnika', right: 'zawiera liczne mitochondria dostarczające energii do ruchu' }
  - { left: 'witka plemnika', right: 'długa wypustka wprawiająca plemnik w ruch pływający' }
```

```reveal
title: Zadanie 1 – zagadka chromosomowa u kota
prompt: |
  W komórce skóry kota domowego znajduje się **38 chromosomów**. Podaj liczbę chromosomów w:
  1. komórce wątroby kota,
  2. komórce mięśniowej kota,
  3. plemniku kocura,
  4. komórce jajowej kotki,
  5. zygocie powstałej po zapłodnieniu.

  Uzasadnij krótko swoje odpowiedzi.
hint: 'Najpierw podziel wymienione komórki na somatyczne (pełny zestaw) oraz gamety (połowa zestawu).'
answer: |
  1. **Komórka wątroby:** **38** chromosomów (komórka somatyczna – taka sama liczba jak w skórze).
  2. **Komórka mięśniowa:** **38** chromosomów (komórka somatyczna).
  3. **Plemnik:** **19** chromosomów (gameta – połowa zestawu: $38 : 2 = 19$).
  4. **Komórka jajowa:** **19** chromosomów (gameta – połowa zestawu).
  5. **Zygota:** **38** chromosomów (powstaje z połączenia gamet: $19 + 19 = 38$, więc odtwarza pełny zestaw właściwy dla gatunku).
```

```reveal
title: Zadanie 2 – dlaczego kolano goi się łatwo, a rdzeń kręgowy bardzo trudno?
prompt: 'Otarcie naskórka na kolanie znika bez śladu po kilkunastu dniach, natomiast poważne uszkodzenie tkanki nerwowej w rdzeniu kręgowym goi się niezwykle trudno. Wyjaśnij tę różnicę, odwołując się do komórek macierzystych i zdolności komórek do podziału.'
hint: 'Przypomnij sobie, gdzie w organizmie człowieka jest najwięcej aktywnych komórek macierzystych, a jak zachowują się dojrzałe neurony.'
answer: 'W najgłębszej warstwie naskórka znajduje się bardzo dużo aktywnych **komórek macierzystych**, które ciągle się dzielą i błyskawicznie uzupełniają ubytek nowymi komórkami nabłonkowymi. Natomiast dojrzałe komórki nerwowe (neurony) praktycznie **nie dzielą się**, a w rdzeniu kręgowym brakuje aktywnych komórek macierzystych zdolnych odtworzyć przerwane połączenia nerwowe.'
```

## Sprawdź się

```quiz
title: Pięć pytań o komórki macierzyste i rozrodcze
questions:
  - question: 'Jakie dwie kluczowe cechy wyróżniają komórki macierzyste spośród zwykłych, dojrzałych komórek ciała?'
    options:
      - text: 'Są niewyspecjalizowane, potrafią się wielokrotnie dzielić i przekształcać w różne wyspecjalizowane typy komórek.'
        correct: true
      - text: 'Mają połowę liczby chromosomów i służą wyłącznie do zapłodnienia.'
        feedback: 'To opis komórek rozrodczych (gamet), a nie komórek macierzystych.'
      - text: 'Nie mają jądra komórkowego ani mitochondriów, dzięki czemu zajmują mało miejsca.'
        feedback: 'Bez jądra są dojrzałe krwinki czerwone – komórki macierzyste mają jądro z pełnym DNA, bo muszą się dzielić!'
  - question: 'Wskaż wszystkie miejsca, w których w ciele człowieka występują komórki macierzyste.'
    multiple: true
    options:
      - { text: 'czerwony szpik kostny', correct: true }
      - { text: 'najgłębsza warstwa naskórka', correct: true }
      - { text: 'nabłonek jelita cienkiego', correct: true }
      - { text: 'krew pępowinowa noworodka', correct: true }
      - { text: 'zewnętrzna, zrogowaciała warstwa martwego naskórka', feedback: 'Komórki na samej powierzchni skóry są martwe i złuszczają się – komórki macierzyste leżą głębiej.' }
  - question: 'Ile chromosomów ma prawidłowa komórka somatyczna człowieka, a ile gameta?'
    options:
      - { text: 'komórka somatyczna – 46, gameta – 23', correct: true }
      - { text: 'komórka somatyczna – 23, gameta – 46', feedback: 'Odwrotnie! Pełny zestaw 46 chromosomów buduje ciało, a połowa (23) trafia do gamet.' }
      - { text: 'obie mają po 46 chromosomów', feedback: 'Gdyby gamety miały po 46 chromosomów, po zapłodnieniu liczba chromosomów podwoiłaby się do 92.' }
  - question: 'Dlaczego we wstawce plemnika znajduje się wyjątkowo dużo mitochondriów?'
    options:
      - text: 'Bo mitochondria uwalniają energię potrzebną do intensywnego ruchu witki w drodze do komórki jajowej.'
        correct: true
      - text: 'Bo przechowują 23 chromosomy przekazywane dziecku.'
        feedback: 'Chromosomy znajdują się w jądrze komórkowym w główce plemnika.'
      - text: 'Bo służą jako zapas pokarmu dla rozwijającego się płodu przez całą ciążę.'
        feedback: 'Materiały zapasowe na pierwsze dni rozwoju znajdują się w cytoplazmie dużej komórki jajowej.'
  - question: 'Które zdanie najtrafniej wyjaśnia, dlaczego komórka jajowa jest ogromna i nieruchoma, a plemnik maleńki i szybki?'
    options:
      - text: 'Ich budowa ściśle odpowiada funkcjom: komórka jajowa gromadzi zapasy dla zarodka, a plemnik musi szybko dotrzeć do niej z zestawem 23 chromosomów.'
        correct: true
      - text: 'Komórka jajowa niesie więcej chromosomów niż plemnik, więc musi być większa.'
        feedback: 'Obie gamety niosą dokładnie tyle samo chromosomów – po 23!'
      - text: 'Plemnik jest mały, bo nie zawiera błony komórkowej ani jądra.'
        feedback: 'Plemnik to kompletna komórka – ma błonę, jądro w główce i mitochondria we wstawce.'
```

## Podsumowanie

- **Komórki macierzyste** to niewyspecjalizowane komórki zdolne do wielokrotnych podziałów i przekształcania się w wyspecjalizowane komórki różnych tkanek – odpowiadają za **wzrost** i **regenerację** organizmu.
- Komórki macierzyste występują m.in. w **czerwonym szpiku kostnym**, **naskórku**, **nabłonku jelita**, **wątrobie** oraz w **krwi pępowinowej**.
- **Komórki somatyczne** budują ciało i zawierają pełny zestaw **46 chromosomów** (23 pary), natomiast **komórki rozrodcze (gamety)** – komórki jajowe i plemniki – zawierają po **23 chromosomy**, dzięki czemu w zapłodnieniu odtwarza się pełny zestaw ($23 + 23 = 46$).
- **Komórka jajowa** jest duża, kulista, nieruchoma i bogata w zapasy pokarmowe na pierwsze dni rozwoju zarodka.
- **Plemnik** jest maleńki i ruchliwy: ma **główkę** (jądro z DNA i enzymy), **wstawkę** (mitochondria dające energię) oraz **witkę** (napęd).
