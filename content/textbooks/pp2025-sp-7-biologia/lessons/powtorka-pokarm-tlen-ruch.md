---
title: "Powtórka: materia i energia w organizmie"
requirements: ["III.2.1", "III.2.3", "III.3.1", "III.3.3", "III.4.2", "III.6.3", "I.5"]
minutes: 45
status: szkic
goals:
  - 'połączysz w jedną spójną całość działanie układów pokarmowego, oddechowego, krwionośnego i układu ruchu,'
  - 'uporządkujesz drogę pokarmu w przewodzie pokarmowym oraz drogę powietrza i tlenu w organizmie,'
  - 'utrwalisz najważniejsze pojęcia z działu za pomocą fiszek, parowania i przekrojowych zadań,'
  - 'sprawdzisz swoją gotowość przed sprawdzianem z rozdziału.'
keywords: [powtórka, układ pokarmowy, trawienie, wchłanianie, układ oddechowy, układ krwionośny, oddychanie komórkowe, tętno, szkielet, mięśnie, stawy]
---

## Cztery układy w jednej drużynie

Zjedz rano zwykłą kanapkę, a pół godziny później wsiądź na rower. Z zewnątrz wygląda to banalnie prosto – ale w środku ciała rusza wielka współpraca aż **czterech układów narządów**!

```scene
model: biologia/transport-we-krwi
title: Od kanapki i oddechu do mięśni nóg
caption: 'Schemat, nie mapa ciała: serce widać od przodu, więc jego prawa połowa (PP, PK) jest po lewej. Czerwone krążki – krwinki z tlenem, żółte romby – glukoza, fioletowe kropki – dwutlenek węgla, zielona droga – limfa; krew ubogą w tlen rysujemy umownie na niebiesko. Odczyty to typowe wartości dla młodej, zdrowej osoby.'
height: 480
start: steps
params: { wysilek: 0, ladunek: wszystko, odtwarzaj: false }
controls:
  - { id: wysilek, label: Wysiłek fizyczny, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: ladunek
    label: Ładunek
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie }
      - { value: glukoza, label: glukoza }
      - { value: tlen, label: tlen }
      - { value: co2, label: CO₂ }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Trzy układy i odbiorca
    text: 'U góry **płuca** (układ oddechowy), pośrodku **serce i naczynia** (układ krwionośny), na samym dole **jelito** (układ pokarmowy), a tuż nad nim odbiorca dostaw – pracujące **mięśnie**. **Przypomnij:** jakie dwie dostawy są mięśniom potrzebne do pracy i skąd pochodzi każda z nich? Sprawdzisz w następnych krokach.'
    state: { wysilek: 0, ladunek: wszystko, odtwarzaj: true }
  - title: Dostawa 1 – glukoza
    text: '**Sprawdź:** paliwem jest **glukoza** ze strawionej skrobi kanapki. Wchłania się z jelita do krwi i płynie rozpuszczona w osoczu (żółte romby). **Przypomnij:** gdzie krew odbiera drugą dostawę?'
    focus: jelito
    state: { wysilek: 0, ladunek: glukoza, odtwarzaj: true }
  - title: Dostawa 2 – tlen
    text: '**Sprawdź:** w **płucach** krwinki czerwone ładują tlen i jaśnieją, a lewa połowa serca tłoczy je do mięśni. **Przypomnij:** co mięśnie oddają do krwi i którędy to coś opuszcza ciało?'
    focus: pluca
    state: { wysilek: 0, ladunek: tlen, odtwarzaj: true }
  - title: Odpad wraca do płuc
    text: '**Sprawdź:** to **dwutlenek węgla** (fioletowe kropki). Krew niesie go do prawej połowy serca, a stamtąd do płuc – i wychodzi z wydechem. Jedna sieć naczyń łączy więc jelito, płuca i mięśnie. **Co się stanie, gdy** mocno przyspieszysz na rowerze?'
    state: { wysilek: 0, ladunek: co2, odtwarzaj: true }
  - title: Pod górkę
    text: 'Suwak wysiłku stoi na 100%. Porównaj odczyty z tymi przy 0%: co się stało z tętnem, z liczbą oddechów i z przepływem krwi? Przesuń suwak samodzielnie i obserwuj. **Dlaczego** zmieniają się razem – wyjaśnisz w zadaniu 2 poniżej.'
    focus: odczyty
    state: { wysilek: 100, ladunek: tlen, odtwarzaj: true }
  - title: Ostatni przystanek
    text: 'W naczyniach włosowatych mięśni tlen i glukoza przechodzą do komórek, a dwutlenek węgla – do krwi. **Przypomnij:** jak nazywa się proces, który w komórce uwalnia z nich energię, i gdzie w komórce zachodzi? Sprawdzisz w kroku 4 mapy rozdziału poniżej.'
    focus: miesnie
    state: { wysilek: 0, ladunek: wszystko, odtwarzaj: true }
parts:
  - id: jelito
    name: Jelito
    text: 'Tu glukoza ze strawionego pokarmu wchłania się do krwi (a tłuszcze – najpierw do limfy).'
  - id: pluca
    name: Płuca
    text: 'Tu krew zabiera tlen i oddaje dwutlenek węgla – przez ściany pęcherzyków płucnych.'
  - id: miesnie
    name: Mięśnie
    text: 'Odbiorcy dostaw: biorą tlen i glukozę, oddają dwutlenek węgla. Przy wysiłku – dużo więcej.'
  - id: prawa-polowa
    name: Prawa połowa serca
    text: 'Pompuje krew ubogą w tlen, która wraca z ciała, do płuc.'
  - id: lewa-polowa
    name: Lewa połowa serca
    text: 'Pompuje krew bogatą w tlen, która wraca z płuc, do całego ciała.'
  - id: odczyty
    name: Tętno, oddechy, przepływ
    text: 'Liczba uderzeń serca i oddechów na minutę oraz ilość krwi, która przepływa przez ciało w ciągu minuty.'
```

- **Układ pokarmowy** zamienia kanapkę w drobne cząsteczki odżywcze (m.in. glukozę) i przekazuje je do krwi.
- **Układ oddechowy** pobiera z powietrza tlen ($\text{O}_2$) i usuwa zbędny dwutlenek węgla ($\text{CO}_2$).
- **Układ krwionośny** działa jak ekspresowy transport – dowozi glukozę i tlen do każdej komórki i zabiera odpady.
- W **mitochondriach** komórek zachodzi **oddychanie komórkowe**, które uwalnia energię – a **układ ruchu** (kości, stawy i mięśnie) zamienia tę energię w nacisk na pedały i w ciepło!

## Zintegrowana mapa rozdziału

```steps
title: 'Wielka droga materii i energii – w sześciu krokach'
steps:
  - icon: 🥪
    title: 'Pokarm, trawienie i wchłanianie'
    text: 'Przewód pokarmowy (jama ustna → gardło → przełyk → żołądek → jelito cienkie → jelito grube → odbyt) rozkłada pokarm mechanicznie i chemicznie za pomocą **enzymów** (przy udziale ślinianek, wątroby i trzustki). W **jelicie cienkim** kończy się trawienie i przez **kosmki jelitowe** składniki wchłaniają się do krwi; w **jelicie grubym** wchłaniana jest woda, a bakterie jelitowe wytwarzają m.in. witaminę K i witaminy z grupy B.'
  - icon: 🫁
    title: 'Wdech, wydech i wymiana gazowa'
    text: 'Powietrze biegnie przez jamę nosową, gardło, krtań, tchawicę i oskrzela aż do milionów **pęcherzyków płucnych** oplecionych siecią naczyń włosowatych. Tam zachodzi **wymiana gazowa**: $\text{O}_2$ przechodzi do krwi, a $\text{CO}_2$ z krwi do powietrza wydychanego.'
  - icon: ❤️
    title: 'Serce i dwa obiegi krwi'
    text: 'Czterojamowe serce (2 przedsionki, 2 komory, zastawki pilnujące jednego kierunku) napędza krew przez **tętnice** (od serca), **naczynia włosowate** (wymiana z komórkami) i **żyły** (do serca). **Obieg mały (płucny)** natlenia krew w płucach, a **obieg duży (ustrojowy)** rozwozi tlen i glukozę po całym ciele i odbiera $\text{CO}_2$.'
  - icon: ⚡
    title: 'Oddychanie komórkowe w mitochondriach'
    text: 'W **mitochondriach** żywych komórek zachodzi reakcja: **glukoza + tlen → dwutlenek węgla + woda + energia**. Organizm wykorzystuje tę energię do pracy mięśni, utrzymania stałej temperatury ciała, pracy mózgu, wzrostu i odbudowy tkanek.'
  - icon: ⏱️
    title: 'Wysiłek, tętno i oddech'
    text: 'Podczas ruchu pracujące mięśnie potrzebują znacznie więcej tlenu i wytwarzają więcej $\text{CO}_2$. Dlatego układ oddechowy i krwionośny przyspieszają **synchronicznie** – rosną **tętno** i **częstość oddechów**, a **saturacja ($\text{SpO}_2$)** u zdrowej osoby pozostaje wysoka ($95\text{–}99\%$). Zaburzenie tej współpracy grozi niedotlenieniem (zadyszką, zawrotami głowy).'
  - icon: 🦴
    title: 'Szkielet, stawy i mięśnie'
    text: '**Szkielet** (część bierna: oś ciała i kończyny z obręczami) chroni narządy, wytwarza krwinki w czerwonym szpiku, magazynuje wapń i zawdzięcza wytrzymałość połączeniu twardych **soli mineralnych** i sprężystego **kolagenu**. **Mięśnie szkieletowe** (część czynna) przyczepione **ścięgnami** potrafią tylko ciągnąć – pracują **antagonistycznie** przy ruchomych **stawach** (np. biceps i triceps) i uwalniają dużo **ciepła**.'
done: 'Mapa opanowana – pora na trening!'
```

## Kto co robi dla komórki?

| układ narządów | najważniejsze narządy | główne zadanie | jak współpracuje z innymi? |
|---|---|---|---|
| **pokarmowy** | przewód pokarmowy oraz gruczoły: ślinianki, wątroba, trzustka | trawienie pokarmu i wchłanianie substancji odżywczych oraz wody | dostarcza krwi glukozę, aminokwasy, tłuszcze, witaminy i wapń dla kości i mięśni |
| **oddechowy** | drogi oddechowe (jama nosowa, gardło, krtań, tchawica, oskrzela) i płuca | pobieranie $\text{O}_2$ i usuwanie $\text{CO}_2$ | przekazuje tlen krwi w pęcherzykach płucnych i odbiera od niej $\text{CO}_2$ |
| **krwionośny** | serce, tętnice, żyły, naczynia włosowate, krew | transport substancji odżywczych, gazów oddechowych i ciepła | łączy jelito cienkie i płuca z każdą komórką ciała (w tym z pracującymi mięśniami) |
| **ruchu** | kości, stawy, więzadła (część bierna) oraz mięśnie i ścięgna (część czynna) | poruszanie się, postawa, ochrona narządów, wytwarzanie ciepła | zużywa energię z oddychania komórkowego; w czerwonym szpiku kości powstają krwinki dla krwi |

## Uporządkuj i dopasuj

```order
task: 'Ułóż odcinki przewodu pokarmowego we właściwej kolejności – zgodnie z drogą pokarmu.'
items:
  - 'jama ustna'
  - 'gardło'
  - 'przełyk'
  - 'żołądek'
  - 'jelito cienkie'
  - 'jelito grube'
  - 'odbyt'
```

```order
task: 'Ułóż elementy układu oddechowego we właściwej kolejności – zgodnie z drogą wdychanego powietrza.'
items:
  - 'jama nosowa'
  - 'gardło'
  - 'krtań'
  - 'tchawica'
  - 'oskrzela'
  - 'pęcherzyki płucne'
```

```match
title: 'Połącz pojęcie lub strukturę z działu z jej rolą'
pairs:
  - { left: 'kosmki jelitowe', right: 'zwiększają powierzchnię wchłaniania strawionego pokarmu w jelicie cienkim' }
  - { left: 'pęcherzyki płucne', right: 'miejsce wymiany gazowej między powietrzem a krwią w płucach' }
  - { left: 'mitochondrium', right: 'organellum, w którym zachodzi oddychanie komórkowe i uwalnia się energia' }
  - { left: 'obieg mały (płucny)', right: 'transportuje krew z prawej komory serca do płuc po tlen i z powrotem do lewego przedsionka' }
  - { left: 'czerwony szpik kostny', right: 'wytwarza krwinki czerwone, krwinki białe i płytki krwi' }
  - { left: 'kolagen w kości', right: 'białko nadające kościom sprężystość i odporność na złamanie' }
  - { left: 'maź stawowa', right: 'zmniejsza tarcie w stawie i odżywia chrząstkę stawową' }
  - { left: 'biceps i triceps', right: 'para mięśni antagonistycznych zginająca i prostująca rękę w łokciu' }
```

## Fiszki powtórkowe

```flashcards
title: 'Najważniejsze pojęcia rozdziału'
cards:
  - { front: 'trawienie', back: 'Rozkładanie dużych składników pokarmu na małe cząsteczki (przy udziale enzymów), które mogą przeniknąć do krwi.' }
  - { front: 'wchłanianie', back: 'Przenikanie produktów trawienia przez ściany kosmków jelita cienkiego do krwi (a wody w jelicie grubym).' }
  - { front: 'wymiana gazowa w płucach', back: 'Przenikanie tlenu z pęcherzyków płucnych do krwi oraz dwutlenku węgla z krwi do pęcherzyków.' }
  - { front: 'tętnica', back: 'Naczynie krwionośne o grubych, sprężystych ścianach wyprowadzające krew OD serca.' }
  - { front: 'żyła', back: 'Naczynie krwionośne z zastawkami doprowadzające krew DO serca.' }
  - { front: 'oddychanie komórkowe', back: 'Proces w mitochondriach: glukoza + tlen → dwutlenek węgla + woda + energia.' }
  - { front: 'tętno (puls)', back: 'Rytmiczne rozszerzanie się ścian tętnic po skurczach serca, podawane w uderzeniach na minutę.' }
  - { front: 'saturacja (SpO₂)', back: 'Procentowe wysycenie hemoglobiny tlenem we krwi tętniczej (norma: 95–99%).' }
  - { front: 'szkielet osiowy', back: 'Czaszka, kręgosłup (z amortyzującymi krzywiznami w kształcie litery S) i klatka piersiowa.' }
  - { front: 'chrząstka nasadowa', back: 'Pasmo chrząstki w kościach długich umożliwiające wzrost na długość aż do ok. 20.–25. roku życia.' }
  - { front: 'staw', back: 'Ruchome połączenie kości: główka, panewka, chrząstka stawowa, torebka z mazią stawową i więzadła.' }
  - { front: 'praca antagonistyczna mięśni', back: 'Przeciwstawne działanie pary mięśni: gdy jeden się kurczy i ciągnie kość, drugi się rozluźnia.' }
```

## Cztery zadania przekrojowe

Spróbuj odpowiedzieć najpierw samodzielnie w zeszycie, a dopiero potem odsłoń wzorcową odpowiedź!

```reveal
title: 'Zadanie 1 – od kanapki do mięśnia łydki'
prompt: 'Prześledź w 4 krótkich krokach, jak energia zawarta w skrobi z pełnoziarnistej kanapki trafia do pracującego mięśnia łydki biegacza.'
hint: 'Połącz w jeden ciąg: układ pokarmowy → krew → płuca → mitochondrium w mięśniu.'
answer: '1) W **przewodzie pokarmowym** (od jamy ustnej po jelito cienkie) enzymy trawią skrobię do cząsteczek **glukozy**. 2) W **jelicie cienkim** glukoza wchłania się przez kosmki jelitowe do **krwi**. 3) **Układ krwionośny** dowozi glukozę oraz **tlen** pobrany w pęcherzykach płucnych do komórek mięśnia łydki. 4) W **mitochondriach** mięśnia zachodzi **oddychanie komórkowe**, w którym uwalnia się energia potrzebna do skurczu mięśnia (oraz ciepło).'
```

```reveal
title: 'Zadanie 2 – synchronizacja podczas biegu'
prompt: 'Podczas szybkiego biegu tętno wzrosło z $72$ do $144\ \text{ud./min}$, a częstość oddechów z $15$ do $36$ na minutę. Dlaczego oba parametry wzrosły naraz i co by się stało, gdyby podczas biegu przyspieszył wyłącznie oddech, a serce nadal biło w spoczynkowym tempie $72\ \text{ud./min}$?'
answer: 'Pracujące mięśnie potrzebują znacznie więcej tlenu do oddychania komórkowego i wytwarzają więcej $\text{CO}_2$, więc oba układy muszą przyspieszyć **synchronicznie**. Gdyby przyspieszył sam oddech bez przyspieszenia serca, tlen napływałby do pęcherzyków płucnych, ale krew płynęłaby zbyt wolno, żeby dostarczyć go na czas do mięśni i odebrać nadmiar $\text{CO}_2$. Skutkiem byłoby szybkie **niedotlenienie**, silna zadyszka, osłabienie mięśni i zawroty głowy.'
```

```reveal
title: 'Zadanie 3 – kość z octu i kość z ognia'
prompt: 'Porównaj właściwości dwóch kości z doświadczenia: pierwszej moczonej przez 4 dni w occie i drugiej wyprażonej nad płomieniem. Jakich składników zabrakło w każdej z nich i co to mówi o zdrowej kości?'
answer: 'W kości z **octu** kwas rozpuścił **sole mineralne (wapń)** – został elastyczny kolagen, więc kość stała się miękka i giętka. W kości **wyprażonej** ogień spalił **składniki organiczne (kolagen)** – zostały same sole mineralne, więc kość stała się krucha jak kreda. Wniosek: zdrowa kość jest wytrzymała właśnie dzięki połączeniu twardych soli mineralnych i sprężystego kolagenu.'
```

```reveal
title: 'Zadanie 4 – podnoszenie plecaka i rozgrzewka na mrozie'
prompt: 'a) Jak współpracują ze sobą biceps, triceps, ścięgna, kości przedramienia i staw łokciowy, gdy podnosisz plecak, zginając rękę? b) Dlaczego energiczny marsz w chłodny dzień szybko rozgrzewa ciało?'
answer: 'a) **Biceps** kurczy się i przez mocne **ścięgno** ciągnie kość przedramienia w górę; w tym czasie antagonistyczny **triceps** rozluźnia się, a zawiasowy **staw łokciowy** (ze śliską chrząstką i mazią stawową) umożliwia płynny ruch bez tarcia. b) Podczas skurczów mięśni aż **70–75% energii** z oddychania komórkowego uwalnia się w postaci **ciepła**, które krew rozprowadza po organizmie.'
```

## Sprawdź się – test powtórkowy

```quiz
title: 'Test powtórkowy – sześć pytań z całego działu'
questions:
  - question: 'W którym odcinku przewodu pokarmowego kończy się trawienie i zachodzi główne wchłanianie substancji odżywczych do krwi?'
    options:
      - text: 'w jelicie cienkim'
        correct: true
      - text: 'w żołądku'
        feedback: 'W żołądku zaczyna się trawienie białek i niszczone są drobnoustroje, ale główne wchłanianie zachodzi dalej – w jelicie cienkim dzięki kosmkom jelitowym.'
      - text: 'w jelicie grubym'
        feedback: 'Jelito grube wchłania głównie wodę i sole mineralne oraz formuje kał.'
  - question: 'Gdzie w komórce zachodzi oddychanie komórkowe uwalniające energię z glukozy i tlenu?'
    options:
      - text: 'w mitochondriach'
        correct: true
      - text: 'w pęcherzykach płucnych'
        feedback: 'W pęcherzykach płucnych zachodzi wymiana gazowa, a właściwe oddychanie komórkowe odbywa się wewnątrz komórek – w mitochondriach!'
      - text: 'w czerwonym szpiku kostnym'
        feedback: 'Czerwony szpik wytwarza krwinki, a energię z pokarmu uwalniają mitochondria wszystkich żywych komórek.'
  - question: 'Czym zawsze różni się tętnica od żyły?'
    options:
      - text: 'Tętnica wyprowadza krew OD serca, a żyła doprowadza krew DO serca.'
        correct: true
      - text: 'W tętnicy zawsze płynie krew natlenowana, a w żyle zawsze odtlenowana.'
        feedback: 'Uwaga na pułapkę obiegu małego! W tętnicy płucnej płynie krew odtlenowana (do płuc), a w żyłach płucnych – natlenowana (z płuc do serca). Decyduje kierunek względem serca!'
      - text: 'Żyły nie łączą się z sercem, tylko z płucami.'
        feedback: 'Zarówno tętnice, jak i żyły łączą się bezpośrednio z sercem.'
  - question: 'Dlaczego tętna na nadgarstku NIE mierzymy kciukiem?'
    options:
      - text: 'W kciuku wyczuwalny jest własny puls z tętnicy kciuka, co może zafałszować pomiar.'
        correct: true
      - text: 'Kciuk nie dotyka tętnicy promieniowej.'
        feedback: 'Problem nie leży w zasięgu kciuka, lecz w silnie pulsującej tętnicy biegnącej w samym kciuku.'
      - text: 'Nacisk kciuka natychmiast przyspiesza bicie serca.'
        feedback: 'Dotyk nadgarstka nie przyspiesza serca – używamy palca wskazującego i środkowego, żeby nie pomylić pulsów.'
  - question: 'Która struktura łączy mięsień szkieletowy z kością i przenosi na nią siłę skurczu?'
    options:
      - text: 'ścięgno'
        correct: true
      - text: 'więzadło'
        feedback: 'Więzadło łączy kość z kością i stabilizuje staw, a mięsień z kością łączy ścięgno!'
      - text: 'okostna'
        feedback: 'Okostna otacza i odżywia kość od zewnątrz.'
  - question: 'Zaznacz WSZYSTKIE poprawne stwierdzenia podsumowujące dział.'
    multiple: true
    options:
      - text: 'Naturalne krzywizny kręgosłupa w kształcie litery S amortyzują wstrząsy.'
        correct: true
      - text: 'W doświadczeniu z octem z kości znikają sole mineralne, przez co kość staje się miękka i giętka.'
        correct: true
      - text: 'Podczas pracy mięśni większość uwalnianej energii zamienia się w ciepło.'
        correct: true
      - text: 'Biceps potrafi zarówno zginać rękę (ciągnąc kość), jak i ją prostować (popychając kość).'
        feedback: 'Mięśnie potrafią wyłącznie ciągnąć! Rękę prostuje osobny mięsień antagonistyczny – triceps.'
```

## Przed sprawdzianem

```callout
kind: wskazowka
title: 'Lista kontrolna przed sprawdzianem z działu'
text: |
  Sprawdź, czy umiesz bez zaglądania do podręcznika:

  1. wymienić po kolei odcinki przewodu pokarmowego i wyjaśnić rolę jelita cienkiego, wątroby, trzustki i bakterii jelitowych,
  2. opisać drogę powietrza do pęcherzyków płucnych oraz wymianę gazową,
  3. wyjaśnić różnicę między obiegiem małym a dużym oraz między tętnicą a żyłą,
  4. zapisać schemat oddychania komórkowego i wskazać jego miejsce w komórce (mitochondria),
  5. zmierzyć poprawnie tętno i wyjaśnić, dlaczego płuca i serce przyspieszają razem podczas wysiłku,
  6. wymienić funkcje szkieletu, wyjaśnić doświadczenie z octem i ogniem oraz opisać budowę stawu i pracę antagonistyczną bicepsa i tricepsa.
```

## Podsumowanie

- **Układ pokarmowy** dostarcza komórkom budulca i paliwa (glukozy), **oddechowy** zapewnia $\text{O}_2$ i usuwa $\text{CO}_2$, a **krwionośny** transportuje je w dwóch obiegach krwi.
- W **mitochondriach** komórek zachodzi **oddychanie komórkowe** uwalniające energię niezbędną do życia.
- Podczas wysiłku **tętno** i **częstość oddechów** rosną synchronicznie, utrzymując wysokie zaopatrzenie tkanek w tlen.
- **Szkielet** (część bierna) i **mięśnie szkieletowe** pracujące **antagonistycznie** przy **stawach** (część czynna) umożliwiają ruch i wytwarzają ciepło.
- W codziennych wyborach zdrowotnych sprawdzaj wiarygodność informacji medialnych i dbaj o różnorodną dietę, ruch oraz prawidłową postawę.
