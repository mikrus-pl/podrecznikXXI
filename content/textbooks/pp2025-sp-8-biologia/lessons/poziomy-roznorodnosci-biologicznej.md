---
title: Różnorodność biologiczna i jej trzy poziomy
requirements: ["VIII.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest różnorodność biologiczna,'
  - 'przedstawisz trzy poziomy różnorodności biologicznej: genetyczny, gatunkowy i ekosystemowy,'
  - 'podasz przykłady różnorodności na każdym poziomie,'
  - 'wyjaśnisz, dlaczego każdy poziom różnorodności ma znaczenie dla przetrwania organizmów.'
keywords: [różnorodność biologiczna, bioróżnorodność, różnorodność genetyczna, różnorodność gatunkowa, różnorodność ekosystemów, allele, odmiany, gatunek, ekosystem, krajobraz]
---

## Trzy rodzaje różnorodności

Na straganie leżą jabłka: czerwone, zielone, żółte, słodkie i kwaśne. Wszystkie należą do jednego gatunku – jabłoni domowej. Obok, na łące za miastem, rośnie kilkadziesiąt gatunków roślin, a nad nimi latają motyle i trzmiele. Gdy wejdziesz na wzgórze, zobaczysz las, rzekę, pola i jezioro.

Za każdym razem widać różnorodność, ale za każdym razem inną. Biolodzy nazywają te rodzaje **poziomami różnorodności biologicznej**.

```callout
kind: definicja
title: Różnorodność biologiczna
text: '**Różnorodność biologiczna** (bioróżnorodność) to zróżnicowanie życia na Ziemi. Opisujemy ją na trzech poziomach: **genetycznym** (różnice między osobnikami jednego gatunku), **gatunkowym** (różne gatunki) i **ekosystemowym** (różne ekosystemy).'
```

## Poziom genetyczny – różni, choć z jednego gatunku

Popatrz na osoby w swojej klasie. Należycie do jednego gatunku, a jednak macie różny kolor oczu i włosów, różny wzrost, różne grupy krwi. Te różnice wynikają w dużej części z tego, że macie różne **allele** tych samych genów.

Tak samo jest u innych organizmów. Różne odmiany jabłoni, różne rasy psów, różne barwy muszli ślimaków jednego gatunku – to przykłady **różnorodności genetycznej**. To najmniejszy, podstawowy poziom różnorodności.

Po co gatunkowi takie zróżnicowanie? Sprawdź na polu ziemniaków, co się dzieje, gdy pojawia się nowa choroba.

```scene
model: biologia/poziomy-roznorodnosci
title: Pole ziemniaków i zaraza
caption: 'Schemat: 16 roślin jednego gatunku. Kolor kwiatów i liści oznacza odmianę, czyli inny zestaw alleli. Liczby są umowne.'
height: 480
start: steps
params: { poziom: genetyczna, pole: rozne, zaraza: false }
steps:
  - title: Jeden gatunek, cztery odmiany
    text: 'Na polu rosną ziemniaki czterech odmian. To wciąż jeden gatunek, ale rośliny różnią się allelami – widać to po kolorze kwiatów.'
    state: { poziom: genetyczna, pole: rozne, zaraza: false }
    focus: rosliny
  - title: Przychodzi zaraza
    text: 'Na pole trafiają zarodniki organizmu, który wywołuje **zarazę ziemniaka** – chorobę niszczącą liście i bulwy. Dwie odmiany mają allele, które dają odporność. Pozostałe chorują.'
    state: { poziom: genetyczna, pole: rozne, zaraza: true }
    focus: zaraza
  - title: Połowa przetrwała
    text: 'Przeżyła połowa roślin. Rolnik ma z czego zebrać plon i z czego posadzić ziemniaki w przyszłym roku.'
    state: { poziom: genetyczna, pole: rozne, zaraza: true }
    focus: licznik
  - title: Jedna odmiana
    text: 'Teraz pole jest obsadzone jedną, wrażliwą odmianą. Wszystkie rośliny mają takie same allele. Przełącz **Zaraza** i sprawdź, ile roślin przetrwa.'
    state: { poziom: genetyczna, pole: jednakowe, zaraza: false }
parts:
  - id: rosliny
    name: Rośliny jednego gatunku
    text: 'Wszystkie to ziemniaki, ale odmiany różnią się allelami – a przez to barwą kwiatów, kształtem bulw i odpornością na choroby.'
  - id: zaraza
    name: Zaraza ziemniaka
    text: 'Choroba wywoływana przez organizm podobny do grzyba. Jego zarodniki przenoszą się z wiatrem i deszczem, a zaatakowane rośliny brązowieją i gniją.'
  - id: licznik
    name: Ile roślin przetrwało?
    text: 'Na polu z różnymi odmianami część roślin ma allele odporności. Na polu jednej odmiany wszystkie rośliny są tak samo wrażliwe.'
controls:
  - id: pole
    label: Pole
    type: choice
    options: [{ value: rozne, label: różne odmiany }, { value: jednakowe, label: jedna odmiana }]
  - { id: zaraza, label: Zaraza, type: toggle, value: false }
```

To nie jest wymyślony przykład. W połowie XIX wieku w Irlandii uprawiano niemal wyłącznie jedną odmianę ziemniaka. Gdy w 1845 roku pojawiła się zaraza ziemniaka, plony przepadły w całym kraju. W latach głodu 1845–1849 zmarło około miliona osób.

Im większa różnorodność genetyczna gatunku, tym większa szansa, że przy zmianie warunków część osobników będzie miała allele pozwalające przeżyć. Taką zmianą może być nowa choroba, susza albo ocieplenie. Gatunek o małej różnorodności genetycznej jest bardziej narażony na wymarcie.

```callout
kind: ciekawostka
title: Żubry z dwunastu przodków
text: 'Na początku XX wieku żubry wyginęły na wolności. Wszystkie żyjące dziś żubry pochodzą od zaledwie 12 zwierząt, które przetrwały w ogrodach zoologicznych. Mają więc bardzo małą różnorodność genetyczną. Dlatego hodowcy starannie dobierają pary do rozrodu, a każde stado jest pod stałą obserwacją lekarzy weterynarii.'
```

## Poziom gatunkowy – ile gatunków żyje w jednym miejscu?

Drugi poziom to **różnorodność gatunkowa**: liczba różnych gatunków, które żyją na danym terenie. Porównaj dwa kawałki terenu tej samej wielkości.

```scene
model: biologia/poziomy-roznorodnosci
title: Trawnik i łąka kwietna
caption: 'Dwa kawałki terenu tej samej wielkości (schemat). Liczby gatunków są umowne – na prawdziwej łące bywa ich kilkadziesiąt.'
height: 460
start: steps
params: { poziom: gatunkowa }
steps:
  - title: Trawnik
    text: 'Trawnik kosi się co tydzień. Wytrzymują to głównie trawy i kilka niskich roślin, np. mniszek. Gatunków jest mało.'
    state: { poziom: gatunkowa }
    focus: trawnik
  - title: Łąka kwietna
    text: 'Na łące koszonej raz albo dwa razy w roku rosną trawy i wiele gatunków kwiatów. Każdy kwitnie w innym czasie – od wiosny do jesieni.'
    state: { poziom: gatunkowa }
    focus: laka-kwietna
  - title: Więcej roślin – więcej zwierząt
    text: 'Różne kwiaty to pokarm dla różnych owadów przez cały sezon. Owady są z kolei pokarmem ptaków, płazów i nietoperzy. Bogactwo gatunków roślin pociąga za sobą bogactwo zwierząt.'
    state: { poziom: gatunkowa }
    focus: zapylacze
parts:
  - id: trawnik
    name: Trawnik
    text: 'Częste koszenie sprawia, że przeżywa tu niewiele gatunków roślin. Dla owadów prawie nie ma pokarmu.'
  - id: laka-kwietna
    name: Łąka kwietna
    text: 'Wiele gatunków roślin, które kwitną w różnych porach roku. Każdy gatunek zajmuje trochę inne miejsce i ma innych zapylaczy.'
  - id: zapylacze
    name: Owady
    text: 'Motyle, trzmiele, koniki polne. Jedne zapylają kwiaty, inne zjadają liście – wszystkie są pokarmem dla kolejnych zwierząt.'
```

Na Ziemi opisano dotąd około dwóch milionów gatunków organizmów. Naukowcy szacują, że w rzeczywistości jest ich kilka razy więcej – wiele żyje w tropikach i w oceanach, gdzie nikt ich jeszcze nie zbadał.

Dlaczego liczba gatunków ma znaczenie? W ekosystemie bogatym w gatunki każdy organizm ma wiele powiązań w sieci pokarmowej. Gdy jeden gatunek zniknie, jego rolę mogą częściowo przejąć inne. W ekosystemie ubogim w gatunki zniknięcie jednego z nich może zachwiać całą siecią.

## Poziom ekosystemowy – różne miejsca do życia

Trzeci poziom to **różnorodność ekosystemów**. Spójrz na krajobraz z góry.

```scene
model: biologia/poziomy-roznorodnosci
title: Krajobraz z góry
caption: 'Schemat krajobrazu – proporcje są umowne. Kliknij ekosystem, żeby przeczytać, czym się wyróżnia.'
height: 460
start: steps
params: { poziom: ekosystemowa }
steps:
  - title: Mozaika ekosystemów
    text: 'W jednym krajobrazie sąsiadują las, łąka, rzeka, jezioro, torfowisko i pole. Każdy z tych ekosystemów ma inne warunki: inne światło, wilgotność, glebę, temperaturę.'
    state: { poziom: ekosystemowa }
  - title: Inne warunki – inne gatunki
    text: 'W lesie jest cień i wilgoć, więc żyją tam inne gatunki niż na nasłonecznionej łące. Na torfowisku jest mokro i kwaśno – rosną tam np. torfowce i rosiczki, których nie spotkasz w lesie.'
    state: { poziom: ekosystemowa }
    focus: torfowisko
  - title: Gatunki korzystają z kilku ekosystemów
    text: 'Ropucha zimuje na lądzie, a rozmnaża się w wodzie. Bocian buduje gniazdo we wsi, a żeruje na łąkach i w rowach. Gdy zniknie jeden ekosystem, takie gatunki tracą część swojego świata.'
    state: { poziom: ekosystemowa }
    focus: laka
  - title: Twoja kolej
    text: 'Kliknij każdy ekosystem na mapie. Który z nich powstał dzięki człowiekowi i bez jego pracy zmieniłby się w inny?'
    state: { poziom: ekosystemowa }
parts:
  - id: las
    name: Las
    text: 'Wiele warstw roślin – od mchów po korony drzew – daje schronienie bardzo wielu gatunkom. Dno lasu jest zacienione i wilgotne.'
  - id: laka
    name: Łąka
    text: 'Nasłoneczniona, z trawami i kwiatami. Półnaturalny ekosystem – utrzymuje się dzięki koszeniu albo wypasowi. Bez tego zarosłaby krzewami.'
  - id: rzeka
    name: Rzeka
    text: 'Woda płynąca, chłodna i dobrze natleniona. Łączy różne ekosystemy – jest drogą dla ryb i korytarzem dla wielu zwierząt.'
  - id: jezioro
    name: Jezioro
    text: 'Woda stojąca. Przy brzegu rosną trzciny, w toni żyją ryby i plankton, na dnie – larwy owadów i małże.'
  - id: torfowisko
    name: Torfowisko
    text: 'Stale podmokłe, kwaśne podłoże. Szczątki roślin nie rozkładają się tu do końca, tylko odkładają się jako torf. Rosną tu gatunki, które nigdzie indziej nie wytrzymują konkurencji.'
  - id: pole
    name: Pole uprawne
    text: 'Ekosystem stworzony przez człowieka. Rośnie tu zwykle jeden gatunek uprawny, więc różnorodność jest mała – chyba że pole otaczają miedze i zadrzewienia.'
```

Różnorodność ekosystemów w Polsce jest duża: mamy morze i wydmy, jeziora Pomorza i Mazur, rozległe bagna nad Biebrzą, Puszczę Białowieską i wysokie góry – Tatry. Każde z tych miejsc jest domem dla innego zestawu gatunków.

## Jak łączą się trzy poziomy?

Poziomy różnorodności nie istnieją osobno. Są jak pudełka włożone jedno w drugie.

```steps
title: Od genów do krajobrazu
steps:
  - icon: 🧬
    title: Geny
    text: 'Każdy gatunek to wiele osobników o różnych allelach. To różnorodność genetyczna.'
  - icon: 🐞
    title: Gatunki
    text: 'W każdym ekosystemie żyje wiele gatunków, powiązanych zależnościami pokarmowymi i innymi. To różnorodność gatunkowa.'
  - icon: 🌲
    title: Ekosystemy
    text: 'Krajobraz to mozaika ekosystemów, a w każdym żyje inny zestaw gatunków. To różnorodność ekosystemów.'
  - icon: ⚠️
    title: Strata na jednym poziomie
    text: 'Gdy osuszymy torfowisko, znika ekosystem. Razem z nim giną gatunki, które żyły tylko tam, i wszystkie ich allele. Strata na wyższym poziomie zawsze zabiera coś z niższych.'
done: Rozumiem
```

Jak człowiek wpływa na różnorodność biologiczną i jak ją chronimy, dowiesz się w lekcjach [Dobór sztuczny i tempo współczesnego wymierania gatunków](/lekcja/pp2025-sp-8-biologia/dobor-sztuczny-i-wymieranie) oraz [Formy ochrony przyrody w Polsce](/lekcja/pp2025-sp-8-biologia/formy-ochrony-przyrody-w-polsce).

## Poćwicz

```match
title: Który to poziom różnorodności?
pairs:
  - { left: 'różne odmiany jabłoni w sadzie', right: 'różnorodność genetyczna' }
  - { left: 'ponad 30 gatunków roślin na łące kwietnej', right: 'różnorodność gatunkowa' }
  - { left: 'las, jezioro i torfowisko w jednej gminie', right: 'różnorodność ekosystemów' }
  - { left: 'osuszenie jedynego torfowiska w okolicy', right: 'utrata różnorodności ekosystemów' }
```

```reveal
title: Zadanie 1 – po co bank nasion?
prompt: 'W bankach genów przechowuje się nasiona setek starych odmian zbóż i warzyw, których dziś prawie nikt już nie uprawia. Wyjaśnij, po co to robić.'
hint: 'Pomyśl o polu ziemniaków i zarazie. Co, jeśli pojawi się nowa choroba albo zmieni się klimat?'
answer: 'Stare odmiany mają allele, których nie ma w odmianach uprawianych dziś. Wśród nich mogą być allele odporności na nowe choroby albo na suszę. Gdy warunki się zmienią, hodowcy mogą je wykorzystać do wyhodowania nowych odmian. Bank nasion chroni więc różnorodność genetyczną roślin uprawnych.'
```

```reveal
title: Zadanie 2 – trawnik czy łąka?
prompt: 'Szkoła chce zamienić część trawnika przy boisku na łąkę kwietną koszoną dwa razy w roku. Podaj dwa argumenty biologiczne za tym pomysłem.'
hint: 'Co zmieni się w liczbie gatunków roślin i co z tego wyniknie dla zwierząt?'
answer: '1. Na rzadko koszonej łące zakwitnie i wyda nasiona wiele gatunków roślin – wzrośnie różnorodność gatunkowa. 2. Kwiaty kwitnące od wiosny do jesieni dadzą pokarm pszczołom, trzmielom i motylom, a owady – ptakom. Łąka stanie się ważnym ogniwem sieci pokarmowej – trawnik prawie nie daje owadom pokarmu.'
```

## Sprawdź się

```quiz
title: Poziomy różnorodności biologicznej
questions:
  - question: Które zdanie opisuje różnorodność genetyczną?
    options:
      - { text: 'Osobniki jednego gatunku różnią się allelami, np. barwą kwiatów czy grupą krwi.', correct: true }
      - { text: 'Na łące żyje wiele gatunków roślin i owadów.', feedback: 'To różnorodność gatunkowa – chodzi o liczbę różnych gatunków.' }
      - { text: 'W krajobrazie sąsiadują las, jezioro i pole.', feedback: 'To różnorodność ekosystemów.' }
  - question: Dlaczego choroba łatwiej niszczy pole obsadzone jedną odmianą ziemniaka?
    options:
      - { text: 'Wszystkie rośliny mają takie same allele, więc są tak samo wrażliwe.', correct: true }
      - { text: 'Jedna odmiana zawsze rośnie wolniej.', feedback: 'Tempo wzrostu nie ma tu znaczenia. Liczy się to, że żadna roślina nie ma alleli odporności.' }
      - { text: 'Choroby atakują tylko pola z jedną odmianą.', feedback: 'Choroba atakuje każde pole, ale na polu z wieloma odmianami część roślin może być odporna.' }
  - question: 'Zaznacz wszystkie przykłady różnorodności ekosystemów w Polsce.'
    multiple: true
    options:
      - { text: 'bagna nad Biebrzą', correct: true }
      - { text: 'Puszcza Białowieska', correct: true }
      - { text: 'Morze Bałtyckie', correct: true }
      - { text: 'różne rasy psów', feedback: 'Rasy psów należą do jednego gatunku – to przykład różnorodności genetycznej.' }
  - question: Dlaczego ekosystem bogaty w gatunki jest stabilniejszy niż ubogi?
    options:
      - { text: 'Gdy zniknie jeden gatunek, jego rolę mogą częściowo przejąć inne.', correct: true }
      - { text: 'Bo bogate ekosystemy nie mają drapieżników.', feedback: 'Drapieżniki są częścią bogatych ekosystemów. Stabilność wynika z wielu powiązań w sieci pokarmowej.' }
      - { text: 'Bo gatunki w bogatym ekosystemie nigdy nie giną.', feedback: 'Gatunki giną także tam, ale ich zniknięcie mniej zaburza całą sieć.' }
  - question: Co się dzieje z różnorodnością, gdy osuszy się torfowisko?
    options:
      - { text: 'Znika ekosystem, a razem z nim gatunki związane tylko z nim i ich allele.', correct: true }
      - { text: 'Nic, bo gatunki z torfowiska przeniosą się do lasu.', feedback: 'Gatunki torfowisk potrzebują mokrego, kwaśnego podłoża – w lesie nie przetrwają.' }
      - { text: 'Różnorodność rośnie, bo powstaje nowe pole.', feedback: 'Pole uprawne zwykle ma znacznie mniej gatunków niż torfowisko, które zniszczono.' }
```

## Podsumowanie

- **Różnorodność biologiczna** to zróżnicowanie życia na Ziemi na trzech poziomach: genetycznym, gatunkowym i ekosystemowym.
- **Różnorodność genetyczna** to różne allele u osobników jednego gatunku. Dzięki niej część osobników może przetrwać nowe warunki, np. chorobę albo suszę.
- **Różnorodność gatunkowa** to liczba gatunków na danym terenie. Im więcej gatunków, tym więcej powiązań w ekosystemie i tym jest on stabilniejszy.
- **Różnorodność ekosystemów** to bogactwo różnych środowisk – lasów, łąk, wód, torfowisk. Każde z nich ma inne warunki i inny zestaw gatunków.
- Poziomy są ze sobą powiązane: utrata ekosystemu oznacza utratę gatunków, a utrata gatunku – utratę jego alleli.
