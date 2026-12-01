---
title: "Wirusy – na granicy życia"
requirements: ["II.2.1", "II.2.2"]
minutes: 45
status: szkic
goals:
  - 'opiszesz, jak zbudowany jest wirus,'
  - 'uzasadnisz, dlaczego wirusy nie są organizmami,'
  - 'wyjaśnisz, jak wirus namnaża się w komórce,'
  - 'przedstawisz, jak szerzą się grypa, ospa wietrzna, różyczka, świnka, odra i AIDS oraz jak się przed nimi chronić.'
keywords: [wirus, materiał genetyczny, białkowa otoczka, komórka gospodarza, namnażanie, grypa, ospa wietrzna, różyczka, świnka, odra, HIV, AIDS, szczepienie]
---

## Coś mniejszego niż bakteria

Pod koniec XIX wieku liście tytoniu na plantacjach pokrywały się jasnymi plamami. Badacze przepuścili sok z chorych liści przez filtr z porcelany. Taki filtr zatrzymuje wszystkie bakterie.

Przesączony sok nadal zarażał zdrowe rośliny. Sprawca choroby musiał więc być dużo mniejszy od bakterii. Nazwano go **wirusem** – po łacinie *virus* znaczy „jad”.

Wirusy są zwykle kilkadziesiąt razy mniejsze od bakterii. Nie widać ich pod zwykłym mikroskopem szkolnym. Zobaczono je dopiero pod mikroskopem elektronowym, który powiększa nawet milion razy.

## Jak zbudowany jest wirus?

Pięć królestw z poprzedniej lekcji różni się budową komórek, ale jedno je łączy: wszystkie organizmy są zbudowane z komórek. Porównaj teraz bakterię z wirusem.

```scene
model: biologia/bakteria-a-wirus
title: 'Bakteria i wirus obok siebie'
caption: 'Model nie zachowuje proporcji: wirus jest kilkadziesiąt razy mniejszy od bakterii, a komórka człowieka – kilkanaście razy większa od bakterii. Namnażanie wirusa trwa godziny, a nie sekundy.'
height: 460
start: steps
params: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: budowa
    options:
      - { value: budowa, label: budowa }
      - { value: namnazanie, label: namnażanie }
  - { id: skala, label: Prawdziwa skala, type: toggle, value: false }
steps:
  - title: Bakteria to komórka
    text: 'Po lewej **bakteria**. Ma ścianę komórkową, błonę, cytoplazmę z rybosomami i DNA. To żywa komórka – sama się odżywia i sama się dzieli.'
    camera: [-1.75, 1.0, 3.6]
    target: [-1.75, 0.95, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
  - title: Wirus to nie komórka
    text: 'Po prawej **wirus**. Ma tylko **materiał genetyczny** (różowy) w **białkowej otoczce**. Nie ma błony, cytoplazmy ani rybosomów.'
    focus: kapsyd
    camera: [1.75, 0.6, 3.4]
    target: [1.75, 0.5, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
  - title: Przepis bez kuchni
    text: 'Materiał genetyczny wirusa to przepis na nowe wirusy. Sam przepis jednak nic nie ugotuje. Wirus nie ma żadnych „narzędzi”, którymi mógłby zbudować swoje kopie.'
    focus: genom
    camera: [1.75, 0.6, 3.4]
    target: [1.75, 0.5, 0]
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: false }
  - title: Prawdziwa skala
    text: 'Tak wyglądają obok siebie w prawdziwych proporcjach. Wirus to drobinka przy bakterii.'
    state: { widok: budowa, antybiotyk: false, gospodarz: false, skala: true }
  - title: Wirus w komórce
    text: 'Wirus przyczepia się do żywej komórki i wprowadza do niej swój materiał genetyczny. Według tego przepisu komórka zaczyna budować nowe wirusy **własnymi rybosomami**. Nowe wirusy opuszczają komórkę i atakują następne.'
    state: { widok: namnazanie, antybiotyk: false, gospodarz: true, skala: false }
parts:
  - id: sciana
    name: Ściana komórkowa bakterii
    text: 'Sztywna osłona komórki bakterii. Wirus jej nie ma.'
  - id: rybosomy
    name: Rybosomy
    text: 'Wytwarzają białka. Ma je każda komórka. Wirus ich nie ma – używa rybosomów komórki, którą zaatakował.'
  - id: nukleoid
    name: DNA bakterii
    text: 'Materiał genetyczny bakterii. Leży wprost w cytoplazmie, bo bakteria nie ma jądra.'
  - id: kapsyd
    name: Białkowa otoczka wirusa
    text: 'Chroni materiał genetyczny wirusa. Niektóre wirusy, np. wirus grypy, mają na niej jeszcze dodatkową osłonkę.'
  - id: genom
    name: Materiał genetyczny wirusa
    text: 'DNA albo RNA – przepis na nowe wirusy. Działa dopiero wewnątrz żywej komórki.'
  - id: gospodarz
    name: Komórka gospodarza
    text: 'Żywa komórka, w której wirus się namnaża. Buduje nowe wirusy z własnych zapasów i własnymi rybosomami.'
```

```callout
kind: definicja
title: 'Wirus'
text: '**Wirus** to drobna cząstka zbudowana z materiału genetycznego (DNA albo RNA) i otaczającej go **białkowej otoczki**. Wirus nie ma budowy komórkowej i namnaża się tylko wewnątrz żywej komórki.'
```

## Dlaczego wirus nie jest organizmem?

Każdy organizm wykonuje czynności życiowe. Sprawdźmy je po kolei u wirusa.

```steps
title: 'Czynności życiowe wirusa? Sprawdźmy'
steps:
  - title: 'Budowa'
    text: 'Każdy organizm jest zbudowany z co najmniej jednej komórki. Wirus nie ma budowy komórkowej – to tylko materiał genetyczny w białkowej otoczce.'
  - title: 'Odżywianie i oddychanie'
    text: 'Wirus nie pobiera pokarmu i nie uwalnia z niego energii. Poza komórką nic się w nim nie dzieje.'
  - title: 'Wzrost i reagowanie na bodźce'
    text: 'Wirus nie rośnie i nie reaguje na otoczenie. Unosi się w powietrzu albo leży na klamce jak drobinka kurzu.'
  - title: 'Rozmnażanie'
    text: 'Wirus nie potrafi sam się rozmnożyć. Nowe wirusy buduje dopiero żywa komórka, do której wirus się dostał.'
  - title: 'Wniosek'
    text: 'Poza komórką wirus jest martwą cząstką. Sam nie wykonuje czynności życiowych, więc **nie jest organizmem** i nie należy do żadnego królestwa.'
done: 'Rozumiem'
```

```callout
kind: ciekawostka
title: 'Wirus jak kryształ soli'
text: 'W 1935 roku wirusa, który atakuje tytoń, udało się zamienić w kryształki – podobne do kryształków soli. Żaden organizm nie przetrwałby zamiany w kryształ. A wirus po rozpuszczeniu w wodzie znów zarażał rośliny.'
```

Dlatego biolodzy nazywają wirusy **bezkomórkowymi formami materii**. Są na granicy życia: w komórce zachowują się trochę jak żywe, poza nią – jak martwa substancja.

```order
task: 'Ułóż etapy namnażania wirusa w kolejności.'
items:
  - 'Wirus przyczepia się do żywej komórki.'
  - 'Materiał genetyczny wirusa wnika do komórki.'
  - 'Komórka buduje części nowych wirusów.'
  - 'Z części składają się nowe wirusy.'
  - 'Nowe wirusy opuszczają komórkę i atakują następne.'
```

## Choroby wywoływane przez wirusy

Wirusy atakują rośliny, zwierzęta i ludzi. Wiele chorób wirusowych przenosi się **drogą kropelkową**. Chory kaszle albo kicha, a kropelki śliny z wirusami trafiają do nosa i ust innej osoby.

Niektóre wirusy przenoszą się **przez krew**. Tak jest z wirusem HIV, który wywołuje AIDS.

```scene
model: biologia/drogi-zakazenia
title: 'Jak przerwać drogę wirusa?'
caption: 'Schemat: rozmiary i odległości są umowne, drobnoustroje ogromnie powiększone. Klikaj sposoby ochrony pod rysunkiem i patrz, gdzie zatrzymują wirusa. Każdy z nich zmniejsza ryzyko zakażenia, ale żaden nie usuwa go całkiem – dlatego łączymy kilka.'
height: 480
start: steps
params: { droga: kropelkowa, ochrona: [] }
controls:
  - id: droga
    label: Droga zakażenia
    type: choice
    value: kropelkowa
    options:
      - { value: kropelkowa, label: kropelkowa }
      - { value: krew, label: przez krew }
steps:
  - title: Kropelki z kaszlem
    text: 'Chora osoba kaszle. Wirusy grypy lecą w kropelkach śliny do **nosa i ust** zdrowej osoby. Tak samo szerzą się odra, świnka, różyczka i ospa wietrzna.'
    state: { droga: kropelkowa, ochrona: [] }
  - title: Chory zostaje w domu
    text: 'Chora osoba nie idzie do szkoły ani do pracy i nie spotyka zdrowych osób. Kropelki z wirusami do nich nie docierają.'
    state: { droga: kropelkowa, ochrona: [izolacja] }
  - title: Wietrzenie
    text: 'Otwarte okno rozrzedza i wywiewa kropelki. Do zdrowej osoby trafia ich dużo mniej.'
    state: { droga: kropelkowa, ochrona: [wietrzenie] }
  - title: Szczepienie
    text: 'Osoba zaszczepiona (niebieska obwódka) ma już w organizmie **przeciwciała** – cząsteczki, które rozpoznają tego wirusa. Wirusy docierają do nosa, ale przeciwciała szybko je unieszkodliwiają.'
    state: { droga: kropelkowa, ochrona: [szczepienie] }
  - title: Przez krew
    text: 'Wirus HIV i wirus zapalenia wątroby typu B (choroba WZW B) mogą być na igle albo na narzędziu, którego wcześniej użyła zakażona osoba. Wnikają do krwi przez ranę albo ukłucie.'
    state: { droga: krew, ochrona: [] }
  - title: Sterylne narzędzia
    text: 'Jednorazowe igły i wyjałowione, czyli sterylne, narzędzia chronią przed oboma wirusami. Przed WZW B chroni też szczepienie. Przeciw HIV szczepionki nie ma.'
    state: { droga: krew, ochrona: [sterylne] }
parts:
  - id: zrodlo
    name: Źródło zakażenia
    text: 'Chora osoba – także taka, która nie ma jeszcze objawów – albo skażone narzędzie.'
  - id: przenoszenie
    name: Droga przenoszenia
    text: 'Którędy wirus wędruje: w kropelkach śliny albo z krwią na igle.'
  - id: wrota
    name: Wrota zakażenia
    text: 'Miejsce, przez które wirus wnika do ciała – nos i usta albo rana czy ukłucie.'
  - id: ochrona
    name: Sposoby ochrony
    text: 'Każdy przerywa łańcuch zakażenia w innym miejscu: u chorego, po drodze albo u zdrowej osoby.'
```

| choroba | jak się szerzy | jak się chronić |
|---|---|---|
| grypa | drogą kropelkową, także przez brudne ręce | szczepienie co roku, mycie rąk, wietrzenie, pozostanie w domu w czasie choroby |
| ospa wietrzna | drogą kropelkową i przez płyn z pęcherzyków na skórze chorego | szczepienie, unikanie kontaktu z chorym |
| różyczka | drogą kropelkową; chora kobieta w ciąży może zarazić dziecko, które nosi | szczepienie |
| świnka | drogą kropelkową i przez ślinę, np. przy piciu z jednego kubka | szczepienie, własny kubek i sztućce |
| odra | drogą kropelkową; wirus długo unosi się w powietrzu, odra jest bardzo zaraźliwa | szczepienie |
| AIDS (wirus HIV) | przez krew, podczas kontaktów płciowych, od matki do dziecka | niedotykanie cudzej krwi, własna maszynka i szczoteczka do zębów, jednorazowe igły i wyjałowione narzędzia |

```callout
kind: zapamietaj
title: 'Szczepienia chronią przed wieloma chorobami wirusowymi'
text: 'W Polsce dzieci dostają jedną szczepionkę przeciw **odrze, śwince i różyczce** (w dwóch dawkach). Istnieją też szczepionki przeciw ospie wietrznej i grypie. Szczepionka przeciw grypie jest co roku inna, bo wirus grypy szybko się zmienia.'
```

```callout
kind: uwaga
title: 'Antybiotyk nie leczy chorób wirusowych'
text: 'Antybiotyki niszczą bakterie – uszkadzają ich ścianę komórkową albo rybosomy. Wirus nie ma ani ściany, ani własnych rybosomów, więc antybiotyk na niego nie działa. Leki zawsze dobiera lekarz – nie bierz ich na własną rękę.'
```

```callout
kind: wskazowka
title: 'Przez co HIV się nie przenosi'
text: 'Wirus HIV szybko ginie poza organizmem. Nie zarazisz się przez podanie ręki, przytulenie, wspólną ławkę, kubek, basen ani przez ukąszenie komara. Jeśli znajdziesz zużytą strzykawkę, nie dotykaj jej i powiedz o niej dorosłej osobie.'
```

```callout
kind: ciekawostka
title: 'Choroba, której już nie ma'
text: 'Dawniej groźna była także **ospa prawdziwa** – inna choroba niż ospa wietrzna. Dzięki szczepieniom prowadzonym na całym świecie zniknęła z Ziemi. W 1980 roku ogłoszono, że została wytępiona.'
```

## Poćwicz

```reveal
title: 'Zadanie – czy to żyje?'
prompt: 'Kuba mówi: „Wirus żyje, bo się namnaża i wywołuje choroby”. Dlaczego biolodzy nie zgadzają się z Kubą?'
hint: 'Pomyśl, co wirus potrafi zrobić sam, bez komórki.'
answer: 'Wirus nie namnaża się sam. Nowe wirusy buduje dopiero zaatakowana komórka – swoimi rybosomami i ze swoich zapasów. Poza komórką wirus nie odżywia się, nie oddycha i nie rośnie. Nie ma też budowy komórkowej. Dlatego wirus **nie jest organizmem**.'
```

```reveal
title: 'Zadanie – przerwij łańcuch'
prompt: 'Zosia ma grypę. Jej młodszy brat jest zdrowy. Podaj trzy sposoby, które zmniejszą ryzyko, że brat się zarazi.'
hint: 'Pomyśl o chorej osobie, o powietrzu w pokoju i o samym bracie.'
answer: 'Na przykład: Zosia kaszle w zgięcie łokcia albo w chusteczkę i często myje ręce; rodzina wietrzy pokój; brat nie pije z kubka Zosi i myje ręce. Najlepiej chroni szczepienie przeciw grypie zrobione przed sezonem zachorowań.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o wirusy'
questions:
  - question: 'Z czego zbudowany jest wirus?'
    options:
      - text: 'Z materiału genetycznego w białkowej otoczce.'
        correct: true
      - text: 'Z jednej komórki bez jądra.'
        feedback: 'Tak zbudowana jest bakteria. Wirus w ogóle nie ma budowy komórkowej.'
      - text: 'Z jądra komórkowego i cytoplazmy.'
        feedback: 'Wirus nie ma ani jądra, ani cytoplazmy.'
  - question: 'Zaznacz wszystkie powody, dla których wirus nie jest organizmem.'
    multiple: true
    options:
      - text: 'Nie ma budowy komórkowej.'
        correct: true
      - text: 'Namnaża się tylko w żywej komórce.'
        correct: true
      - text: 'Nie odżywia się i nie oddycha.'
        correct: true
      - text: 'Jest bardzo mały.'
        feedback: 'Wielkość nie decyduje o życiu. Bakterie też są bardzo małe, a są organizmami.'
  - question: 'Dlaczego antybiotyk nie leczy grypy?'
    options:
      - text: 'Bo grypę wywołuje wirus, a antybiotyk niszczy bakterie.'
        correct: true
      - text: 'Bo wirus grypy jest za szybki dla leku.'
        feedback: 'Szybkość nie ma znaczenia. Antybiotyk uszkadza ścianę komórkową lub rybosomy bakterii, a wirus ich nie ma.'
      - text: 'Bo antybiotyk działa tylko na skórze.'
        feedback: 'Antybiotyki działają w całym organizmie, ale tylko na bakterie.'
  - question: 'Którą drogą najczęściej szerzą się odra i świnka?'
    options:
      - text: 'kropelkową'
        correct: true
      - text: 'przez krew'
        feedback: 'Przez krew szerzy się np. wirus HIV. Odra i świnka przenoszą się w kropelkach śliny.'
      - text: 'przez ukąszenie komara'
        feedback: 'Komary przenoszą niektóre choroby w krajach tropikalnych, ale nie odrę ani świnkę.'
  - question: 'Co chroni przed zakażeniem wirusem HIV?'
    options:
      - text: 'Niedotykanie cudzej krwi i używanie jednorazowych igieł.'
        correct: true
      - text: 'Niepodawanie ręki osobie zakażonej.'
        feedback: 'Wirus HIV nie przenosi się przez dotyk skóry ani przez przedmioty codziennego użytku.'
      - text: 'Coroczne szczepienie.'
        feedback: 'Przeciw HIV nie ma szczepionki.'
```

## Podsumowanie

- **Wirus** to materiał genetyczny w **białkowej otoczce**. Jest zwykle kilkadziesiąt razy mniejszy od bakterii.
- Wirus **nie jest organizmem**: nie ma budowy komórkowej, nie odżywia się, nie oddycha, nie rośnie i nie namnaża się sam.
- Wirus namnaża się tylko w **żywej komórce** – komórka buduje nowe wirusy swoimi rybosomami.
- Grypa, ospa wietrzna, różyczka, świnka i odra szerzą się **drogą kropelkową**, a wirus HIV, który wywołuje AIDS – głównie **przez krew**.
- Chronią nas **szczepienia**, mycie rąk, wietrzenie i niedotykanie cudzej krwi. Antybiotyk nie działa na wirusy.
